// A stand-in for the Zupe server with made-up songs, so the website can be
// tested without keys, a database or the internet. Every test user is separate.
import http from 'node:http'

const cover = (n) => [{ url: `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="hsl(${n * 47},45%,45%)"/></svg>`)}` }]
const artists = Array.from({ length: 8 }, (_, i) => ({ id: `ar${i}`, name: `Artist ${i}`, images: i === 7 ? [] : cover(i), genres: ['test'] }))
const ref = ({ id, name }) => ({ id, name })
const albums = Array.from({ length: 10 }, (_, i) => ({
  id: `al${i}`, name: `Album ${i}`, album_type: 'album', release_date: '2021-11-05', total_tracks: 4,
  images: i === 9 ? [] : cover(i + 3), artists: [ref(artists[i % 8])],
}))
const tracks = albums.flatMap((album, a) => Array.from({ length: 4 }, (_, i) => ({
  id: `tr${a}-${i}`, name: `Song ${a}-${i}`, duration_ms: 83000 + i * 1000, artists: album.artists,
  album: { id: album.id, name: album.name, images: album.images },
})))
const playlists = Array.from({ length: 5 }, (_, i) => ({
  id: `pl${i}`, name: `Playlist ${i}`, description: 'Made for testing', images: cover(i + 5), type: 'playlist', owner: { display_name: 'Zupe' },
}))
const kinds = { track: tracks, artist: artists, album: albums, playlist: playlists }

const users = new Map()
const sessions = new Map()

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}
  const send = (status, data, headers = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json', ...headers })
    res.end(data === undefined ? undefined : JSON.stringify(data))
  }
  const key = /sid=([\w-]+)/.exec(req.headers.cookie || '')?.[1]
  const user = sessions.get(key)
  const view = (u) => ({ uid: u.uid, fullname: u.fullname, email: u.email, emailVerified: true, hasPreferences: !!u.preferences })
  const start = (status, u) => {
    const sid = crypto.randomUUID()
    sessions.set(sid, u)
    send(status, view(u), { 'Set-Cookie': `sid=${sid}; HttpOnly; SameSite=Lax; Path=/` })
  }
  const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent)
  const route = `${req.method} ${url.pathname}`

  if (route === 'POST /auth/otp/send') return send(200, { required: body.email.startsWith('code') })
  if (route === 'POST /auth/otp/verify') return send(200, { valid: body.code === '012345' })
  if (route === 'POST /auth/signup') {
    if (users.has(body.email)) return send(409, { error: 'That email already has an account' })
    const u = { uid: crypto.randomUUID(), library: [], ...body }
    users.set(body.email, u)
    return start(201, u)
  }
  if (route === 'POST /auth/login') {
    const u = users.get(body.email)
    return u && u.password === body.password ? start(200, u) : send(401, { error: 'Wrong email or password' })
  }
  if (!user) return send(401, { error: 'Please log in' })
  if (route === 'POST /auth/logout') { sessions.delete(key); return send(204) }
  if (route === 'GET /auth/me') return send(200, view(user))
  if (route === 'PUT /api/preferences') { user.preferences = body; return send(200, body) }
  if (route === 'GET /api/preferences') return user.preferences ? send(200, user.preferences) : send(404, { error: 'None yet' })
  if (route === 'GET /api/dashboard') return send(200, { rows: [
    { key: 'newReleases', title: 'New Releases', type: 'album', items: albums.slice(0, 5) },
    { key: 'genre1', title: 'Playlists For You', type: 'playlist', items: playlists },
    { key: 'artistsForYou', title: 'Artists For You', type: 'artist', items: artists.slice(3) },
  ] })
  if (route === 'GET /api/search') {
    const q = url.searchParams.get('q').toLowerCase()
    // The search for "s" answers late, to check that an old answer can't replace a newer one
    if (q === 's') await new Promise((done) => setTimeout(done, 1200))
    return send(200, kinds[url.searchParams.get('type')].filter((item) => item.name.toLowerCase().includes(q)).slice(0, 10))
  }
  if (route === 'POST /api/play') {
    const track = tracks.find((t) => t.id === body.trackId)
    if (track?.id === 'tr1-3') return send(429, { error: "Today's song limit is used up" })
    return track ? send(200, { videoId: 'DkzG2IV8vms', track }) : send(404, { error: 'No such song' })
  }
  if (route === 'GET /lib/songs') return send(200, user.library)
  if (route === 'POST /lib/songs') { user.library.push(tracks.find((t) => t.id === body.trackId)); return send(201, {}) }
  if (parts[0] === 'api' && req.method === 'GET') {
    const [, kind, id, part] = parts
    const item = kinds[kind.slice(0, -1)]?.find((i) => i.id === id)
    if (!item) return send(404, { error: 'Not found' })
    if (part === 'albums') return send(200, albums.filter((a) => a.artists[0].id === id))
    if (part === 'top-tracks') return send(200, tracks.filter((t) => t.artists[0].id === id))
    if (part === 'related') return send(200, artists.filter((a) => a.id !== id).slice(0, 4))
    if (kind === 'albums') return send(200, { ...item, tracks: { items: tracks.filter((t) => t.album.id === id) } })
    if (kind === 'playlists') return send(200, { ...item, tracks: { total: 5, items: tracks.slice(0, 5).map((track) => ({ track })) } })
    return send(200, item)
  }
  send(404, { error: 'Not found' })
}).listen(3090, '127.0.0.1')
