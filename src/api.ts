import type { Album, Artist, DashboardRow, Playlist, Track, User } from '@/types'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response
  try {
    response = await fetch(path, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, "Can't reach the Zupe server. Is it running?")
  }
  const text = await response.text()
  let data: any
  try {
    data = text ? JSON.parse(text) : undefined
  } catch {
    // Not JSON: usually the dev server saying it could not reach the Zupe server.
    throw new ApiError(response.status, "Can't reach the Zupe server. Is it running?")
  }
  if (!response.ok) {
    throw new ApiError(response.status, data?.error || "Can't reach the Zupe server. Is it running?")
  }
  return data as T
}

const get = <T>(path: string) => request<T>('GET', path)
const id = encodeURIComponent
const search = <T>(type: string) => (q: string) => get<T[]>(`/api/search?type=${type}&q=${id(q)}`)

export const api = {
  signup: (body: { fullname: string; email: string; password: string; birthday: string; gender: string }) =>
    request<User>('POST', '/auth/signup', body),
  login: (email: string, password: string) => request<User>('POST', '/auth/login', { email, password }),
  logout: () => request<void>('POST', '/auth/logout'),
  me: () => get<User>('/auth/me'),
  sendOtp: (email: string) => request<{ required: boolean }>('POST', '/auth/otp/send', { email }),
  verifyOtp: (email: string, code: string) =>
    request<{ valid: boolean }>('POST', '/auth/otp/verify', { email, code }),

  savePreferences: (body: { genres: string[]; artists: string[]; albums: string[] }) =>
    request<unknown>('PUT', '/api/preferences', body),

  dashboard: () => get<{ rows: DashboardRow[] }>('/api/dashboard'),
  searchTracks: search<Track>('track'),
  searchArtists: search<Artist>('artist'),
  searchAlbums: search<Album>('album'),
  searchPlaylists: search<Playlist>('playlist'),
  album: (albumId: string) => get<Album>(`/api/albums/${id(albumId)}`),
  playlist: (playlistId: string) => get<Playlist>(`/api/playlists/${id(playlistId)}`),
  artist: (artistId: string) => get<Artist>(`/api/artists/${id(artistId)}`),
  artistAlbums: (artistId: string) => get<Album[]>(`/api/artists/${id(artistId)}/albums`),
  artistTopTracks: (artistId: string) => get<Track[]>(`/api/artists/${id(artistId)}/top-tracks`),
  relatedArtists: (artistId: string) => get<Artist[]>(`/api/artists/${id(artistId)}/related`),
  play: (trackId: string) => request<{ videoId: string; track: Track }>('POST', '/api/play', { trackId }),

  librarySongs: () => get<Track[]>('/lib/songs'),
  addToLibrary: (trackId: string) => request<unknown>('POST', '/lib/songs', { trackId }),
}
