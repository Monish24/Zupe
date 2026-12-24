// What the server sends. The same shapes are written down in the server repo.
export interface Image { url: string }
export interface ArtistRef { id: string; name: string }
export interface Artist extends ArtistRef { images: Image[]; genres: string[] }
export interface Track {
  id: string
  name: string
  duration_ms: number
  artists: ArtistRef[]
  album: { id: string; name: string; images: Image[] }
}
export interface Album {
  id: string
  name: string
  album_type: string
  release_date: string
  total_tracks: number
  images: Image[]
  artists: ArtistRef[]
  tracks?: { items: Track[] }
}
export interface Playlist {
  id: string
  name: string
  description: string
  images: Image[]
  type: string
  owner: { display_name: string }
  tracks?: { total: number; items: { track: Track }[] }
}
export interface User {
  uid: string
  fullname: string
  email: string
  emailVerified: boolean
  hasPreferences: boolean
}
export interface DashboardRow {
  key: string
  title: string
  type: 'album' | 'artist' | 'playlist'
  items: (Album | Artist | Playlist)[]
}
