import { action } from 'vuex-class-component'
import { VuexModule } from './module';
import { api } from '@/api'
import { message } from '@/helpers'
import type { Track, User } from '@/types'

export class playerStore extends VuexModule.With({ namespaced: 'player' }) {

    // The person who is logged in
    user: User | null = null

    // The song that is playing, the ones after it and the ones before it
    // A new object on every play, so playing the same video again still counts
    video: { id: string } | null = null
    songINFO: Track | null = null
    queuenext: Track[] = []
    played: Track[] = []
    error = ""

    // Goes up on every play, so that a slow answer for an older click is ignored
    playCount = 0

    // The songs picked on the sign up pages, saved together on the last one
    favgenres: string[] = []
    favartists: string[] = []

    @action async loadUser(): Promise<User | null> {
        if (!this.user) {
            try {
                this.user = await api.me()
            } catch {
                this.user = null
            }
        }
        return this.user
    }

    @action async logout() {
        await api.logout()
        this.user = null
        this.video = null
        this.songINFO = null
        this.queuenext = []
        this.played = []
    }

    // Play the song at `index` in a list and queue up the rest of the list
    @action async playList({ songs, index }: { songs: Track[]; index: number }) {
        if (!songs[index]) return
        if (this.songINFO) this.played = [...this.played, this.songINFO]
        this.queuenext = songs.slice(index + 1)
        await this.load(songs[index])
    }

    @action async nextSong() {
        const [song, ...rest] = this.queuenext
        if (!song) return
        if (this.songINFO) this.played = [...this.played, this.songINFO]
        this.queuenext = rest
        await this.load(song)
    }

    @action async previousSong() {
        const song = this.played[this.played.length - 1]
        if (!song) return
        this.played = this.played.slice(0, -1)
        if (this.songINFO) this.queuenext = [this.songINFO, ...this.queuenext]
        await this.load(song)
    }

    @action async load(song: Track) {
        const count = ++this.playCount
        this.error = ""
        this.songINFO = song
        try {
            const { videoId } = await api.play(song.id)
            if (count === this.playCount) this.video = { id: videoId }
        } catch (e) {
            if (count === this.playCount) this.error = message(e)
        }
    }
}
