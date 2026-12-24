import { expect, test, type Page } from '@playwright/test'

// A stand-in for YouTube's player script. window.ytLog records what Zupe asked it to do.
const youtube = `
  window.ytLog = [];
  window.YT = { PlayerState: {}, Player: class {
    constructor(el, o) {
      const old = typeof el === 'string' ? document.getElementById(el) : el
      this.box = document.createElement('iframe'); this.box.id = old.id
      this.box.width = o.width; this.box.height = o.height; old.replaceWith(this.box)
      this.o = o; window.ytPlayer = this
      setTimeout(() => o.events.onReady({ target: this }))
    }
    state(n) { this.now = n; this.o.events.onStateChange({ data: n }) }
    loadVideoById(v) { window.ytLog.push('load'); this.state(1) }
    cueVideoById() {} playVideo() { this.state(1) } pauseVideo() { this.state(2) } stopVideo() {}
    getDuration() { return 83 } getCurrentTime() { return 20 } getPlayerState() { return this.now }
    setVolume(v) { this.volume = v } setSize() {} destroy() {} getIframe() { return this.box }
    getVideoLoadedFraction() { return 1 } unMute() {} mute() {}
  } };
  setTimeout(() => window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady());
`

const problems = new WeakMap<Page, string[]>()

test.beforeEach(async ({ page }) => {
  await page.route('https://www.youtube.com/**', (route) => route.fulfill({ contentType: 'text/javascript', body: youtube }))
  const list: string[] = []
  problems.set(page, list)
  page.on('pageerror', (e) => list.push(String(e)))
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('Failed to load resource')) list.push(m.text()) })
})
test.afterEach(({ page }) => { expect(problems.get(page)).toEqual([]) })

async function signUp(page: Page, email: string) {
  await page.goto('/signup')
  await page.getByPlaceholder('Your FIRST NAME').fill('Test')
  await page.getByPlaceholder('Your last name').fill('Person')
  await page.getByPlaceholder('Your date of birth').fill('2000-01-02')
  await page.locator('select').selectOption({ index: 1 })
  await page.getByPlaceholder('Your Email').fill(email)
  await page.getByPlaceholder('At least 8 characters and 1 number').fill('music!123')
  await page.getByPlaceholder('Your password again').fill('music!123')
  await page.getByRole('button', { name: 'CREATE ACCOUNT' }).click()
}

let count = 0
async function newUser(page: Page) {
  const email = `user${Date.now()}${count++}@example.com`
  const reply = await page.request.post('/auth/signup', { data: { fullname: 'Test Person', email, password: 'music!123', birthday: '2000-01-02', gender: 'Other' } })
  expect(reply.status()).toBe(201)
  return email
}

test('sign up with an email code, pick favourites and reach the dashboard', async ({ page }) => {
  await signUp(page, `code${Date.now()}@example.com`)
  await page.getByPlaceholder('Enter OTP Here').fill('999999')
  await page.getByText('Submit').click()
  await expect(page.getByText('Invalid OTP')).toBeVisible()
  await page.getByPlaceholder('Enter OTP Here').fill('012345')
  await page.getByText('Submit').click()

  await expect(page).toHaveURL(/genreselect/)
  for (const genre of ['acoustic', 'afrobeat', 'ambient']) await page.locator(`input[value="${genre}"]`).check()
  await page.getByRole('button', { name: 'Next' }).click()

  for (const [url, search, card, button] of [
    ['artistsselect', 'Search for artists...', '.sart-card', 'Next'],
    ['albumsselect', 'Search for albums...', '.al-slct-card', 'Finish'],
  ]) {
    await expect(page).toHaveURL(new RegExp(url))
    await page.getByPlaceholder(search).fill('a')
    const from = page.locator(url === 'artistsselect' ? '.slct-art-card-container' : '.al-slct-card-container')
    const to = page.locator(url === 'artistsselect' ? '.selected-cards-container' : '.selected-card-container')
    for (let i = 0; i < 3; i++) {
      await from.locator(card).first().dragTo(to)
      await expect(to.locator(card)).toHaveCount(i + 1)
    }
    await page.getByRole('button', { name: button }).click()
  }
  await expect(page).toHaveURL(/dashboard/)
  await expect(page.getByText('New Releases')).toBeVisible()
  await expect(page.locator('.usnc')).toContainText('Test Person')
})

test('sign up without an email code when the server has no mail account', async ({ page }) => {
  await signUp(page, `plain${Date.now()}@example.com`)
  await expect(page).toHaveURL(/genreselect/)
})

test('pages ask for a login, and a wrong password says so', async ({ page }) => {
  const email = await newUser(page)
  await page.context().clearCookies()
  await page.goto('/userLibrary')
  await expect(page).toHaveURL(/login/)
  await page.getByPlaceholder('Your email-id').fill(email)
  await page.getByPlaceholder('Your password').fill('wrong')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('alert')).toHaveText('Wrong email or password')
  await page.getByPlaceholder('Your password').fill('music!123')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL(/userLibrary/)
})

test('play an album, move through the queue, and save a song', async ({ page }) => {
  await newUser(page)
  await page.goto('/dashboard')
  await page.getByText('Album 0').click()
  await expect(page.getByText('Album · 5/11/2021')).toBeVisible()
  await page.getByText('Song 0-1').click()

  const now = page.locator('.csong-text')
  await expect(now).toContainText('Song 0-1')
  const video = await page.locator('.videobox iframe').boundingBox()
  expect(video!.width).toBeGreaterThanOrEqual(200)
  expect(video!.height).toBeGreaterThanOrEqual(200)
  await expect(page.getByAltText('Pause')).toBeVisible()

  // The same demo video every time, so this also checks that a repeat still loads
  await page.getByAltText('Next song').click()
  await expect(now).toContainText('Song 0-2')
  await page.getByAltText('Previous song').click()
  await expect(now).toContainText('Song 0-1')
  await page.evaluate(() => (window as any).ytPlayer.state(0))
  await expect(now).toContainText('Song 0-2')
  // The first video is given to the player as it is made, the other three are loaded into it
  await expect.poll(() => page.evaluate(() => (window as any).ytLog.length)).toBe(3)

  // Past the end of the queue nothing breaks
  await page.getByAltText('Next song').click()
  await page.getByAltText('Next song').click()
  await expect(now).toContainText('Song 0-3')

  await page.getByTitle('Add to library').first().click()
  await expect(page.getByTitle('Add to library').first()).toHaveText('✓')
  await page.locator('.sidebar1 a[href="/userLibrary"]').click()
  await expect(page.getByText('Songs - 1')).toBeVisible()
  await expect(now).toContainText('Song 0-3')
  await page.getByText('Artists', { exact: true }).click()
  await page.locator('.artistcard-lib').click()
  await page.getByText('Song 0-0').click()
  await expect(now).toContainText('Song 0-0')
})

test('go from one artist straight to another, and open a playlist', async ({ page }) => {
  await newUser(page)
  await page.goto('/artistdisplay/ar0')
  await expect(page.locator('.artist-name-shadow')).toHaveText('Artist 0')
  await page.locator('.sim-art-card').first().click()
  await expect(page.locator('.artist-name-shadow')).toHaveText('Artist 1')
  await page.goto('/playlistdisplay/pl2')
  await expect(page.getByText('Playlist • 5 songs')).toBeVisible()
  await page.getByAltText('Shuffle').click()
  await expect(page.locator('.csong-text')).toContainText('Song')
})

test('search shows the newest answer, and errors are shown', async ({ page }) => {
  await newUser(page)
  await page.goto('/searchboard')
  const box = page.getByPlaceholder('Search Songs, Artists, Albums ...')
  await box.fill('s')
  await page.waitForTimeout(500)
  await box.fill('song 1')
  await expect(page.locator('.tr-card')).toHaveCount(3)
  await page.waitForTimeout(1200)
  await expect(page.locator('.result-name').first()).toContainText('Song 1-0')
  await page.locator('.searched-song-card', { hasText: 'Song 1-3' }).click()
  await expect(page.getByRole('alert')).toHaveText("Today's song limit is used up")
})
