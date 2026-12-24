<template>
    <div>
        <div class="main-lib">
            <div class="options-for-lib">
                <div class="songs-lib" v-bind:style="{ background : bgColor1 }" @click="showSongsbtn">
                    Songs
                </div>
                <div class="songs-lib" v-bind:style="{ background : bgColor2 }" @click="showArtistsbtn">
                    Artists
                </div>
                <div class="songs-lib" v-bind:style="{ background : bgColor3 }" @click="showAlbumsbtn">
                    Albums
                </div>
            </div>
            <div class="library-container">
                <div class="lib-title">
                    <span v-if="showSongs">Songs - {{ libsongslist.length }}</span><span v-if="showArtists">Artists - {{libartistslist.length}}</span><span v-if="showAlbums">Albums - {{ libalbumslist.length }}</span><span v-if="showArtistSongs" class="flexx"><img class="artimg" width="250" :src="cover(openartist)" alt=""> <div class="artimgsub">{{ openartist && openartist.artistname }}</div></span><span v-if="showAlbumSongs" class="flexx"><img class="albmimg" width="250" :src="cover(openalbum)" alt=""> <div class="albumimgsub">{{ openalbum && openalbum.albumname }} <br> <div class="subsub">{{ openalbum && openalbum.artistname }}</div></div></span>
                </div>
                <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
                <div v-else-if="!libsongslist.length" class="zupe-message">Nothing here yet. Open an album and press ••• next to a song to save it.</div>
                <div class="songs-content-box" v-if="showSongs">
                    <div class="songcard-lib" v-for="(res, index) in libsongslist" :key="res.id" @click="playFrom(libsongslist, index)">
                        <div class="img-songcard">
                            <img class="imgs" :src="cover(res.album)" width="60" alt="">
                        </div>
                        <div class="txt-sgcard">
                            {{res.name}} <br>
                            <span class="stext">{{res.artists[0] && res.artists[0].name}}</span>
                        </div>
                        <div class="duration">
                            {{getTime(res.duration_ms)}}
                        </div>
                        <div class="threedots">
                            •••
                        </div>
                    </div>
                </div>
                <div class="artists-content-box" v-if="showArtists">
                    <div class="artistcard-lib" v-for="res in libartistslist" :key="res.id" @click="openartSongs(res.id)">
                        <div>
                            <img class="artistlib-img" :src="cover(res)" width="200" alt="">
                        </div>
                        <div class="txt-art-lib">
                            {{res.artistname}}
                        </div>
                    </div>
                </div>
                <div class="artists-content-box" v-if="showAlbums">
                    <div class="artistcard-lib" v-for="res in libalbumslist" :key="res.id" @click="openalbmSongs(res.id)">
                        <div>
                            <img class="albumlib-img" :src="cover(res)" width="200" alt="">
                        </div>
                        <div class="txt-art-lib">
                            {{res.albumname}} <br>
                            <span class="st"> {{res.artistname}} </span>
                        </div>
                    </div>
                </div>
                <div class="songs-content-box1" v-if="showArtistSongs">
                    <div class="songcard-lib" v-for="(res, index) in libartsongslist" :key="res.id" @click="playFrom(libartsongslist, index)">
                        <div class="img-songcard">
                            <img class="imgs" :src="cover(res.album)" width="60" alt="">
                        </div>
                        <div class="txt-sgcard">
                            {{res.name}} <br>
                            <span class="stext">{{res.artists[0] && res.artists[0].name}}</span>
                        </div>
                        <div class="duration">
                            {{getTime(res.duration_ms)}}
                        </div>
                        <div class="threedots">
                            •••
                        </div>
                    </div>
                </div>
                <div class="songs-content-box1" v-if="showAlbumSongs">
                    <div class="songcard-lib" v-for="(res, index) in libalbumsongslist" :key="res.id" @click="playFrom(libalbumsongslist, index)">
                        <div class="img-songcard">
                            <img class="imgs" :src="cover(res.album)" width="60" alt="">
                        </div>
                        <div class="txt-sgcard">
                            {{res.name}} <br>
                            <span class="stext">{{res.artists[0] && res.artists[0].name}}</span>
                        </div>
                        <div class="duration">
                            {{getTime(res.duration_ms)}}
                        </div>
                        <div class="threedots">
                            •••
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { vxm } from "@/store";
import { api } from "@/api";
import { cover, getTime, message } from "@/helpers";
import type { Track } from "@/types";

@Component
export default class userLibrary extends Vue{
    private view: 'songs' | 'artists' | 'albums' | 'artistSongs' | 'albumSongs' = 'songs'
    private libsongslist: Track[] = []
    private openid = ''
    private error = ''
    private cover = cover
    private getTime = getTime

    private get showSongs(){ return this.view === 'songs' }
    private get showArtists(){ return this.view === 'artists' }
    private get showAlbums(){ return this.view === 'albums' }
    private get showArtistSongs(){ return this.view === 'artistSongs' }
    private get showAlbumSongs(){ return this.view === 'albumSongs' }

    private get bgColor1(){ return this.showSongs ? '#2e2a3a' : '#25212e' }
    private get bgColor2(){ return this.showArtists ? '#2e2a3a' : '#25212e' }
    private get bgColor3(){ return this.showAlbums ? '#2e2a3a' : '#25212e' }

    // The artists and albums are worked out from the saved songs
    private get libartistslist(){
        const artists = new Map<string, any>()
        for (const song of this.libsongslist) {
            const artist = song.artists[0]
            if (artist && !artists.has(artist.id)) {
                artists.set(artist.id, { id: artist.id, artistname: artist.name, images: song.album.images })
            }
        }
        return [...artists.values()]
    }
    private get libalbumslist(){
        const albums = new Map<string, any>()
        for (const song of this.libsongslist) {
            if (!albums.has(song.album.id)) {
                albums.set(song.album.id, {
                    id: song.album.id,
                    albumname: song.album.name,
                    artistname: song.artists[0]?.name || '',
                    images: song.album.images,
                })
            }
        }
        return [...albums.values()]
    }
    private get openartist(){ return this.libartistslist.find((artist) => artist.id === this.openid) }
    private get openalbum(){ return this.libalbumslist.find((album) => album.id === this.openid) }
    private get libartsongslist(){ return this.libsongslist.filter((song) => song.artists[0]?.id === this.openid) }
    private get libalbumsongslist(){ return this.libsongslist.filter((song) => song.album.id === this.openid) }

    async created(){
        try {
            this.libsongslist = await api.librarySongs()
        } catch (e) {
            this.error = message(e)
        }
    }
    private showSongsbtn(){ this.view = 'songs' }
    private showArtistsbtn(){ this.view = 'artists' }
    private showAlbumsbtn(){ this.view = 'albums' }
    private openartSongs(id: string){
        this.openid = id
        this.view = 'artistSongs'
    }
    private openalbmSongs(id: string){
        this.openid = id
        this.view = 'albumSongs'
    }
    private playFrom(songs: Track[], index: number){
        vxm.playerStore.playList({ songs, index })
    }
}
</script>

<style scoped lang="scss">
.main-lib {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.options-for-lib {
  display: grid;
  flex: none;
  grid-template-columns: repeat(3, 1fr);
}

.songs-lib {
  padding: 14px;
  color: var(--cream);
  font-size: 18px;
  text-align: center;
  cursor: pointer;
  transition: 0.1s linear;

  &:hover {
    color: white;
  }
}

.library-container {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  padding: clamp(18px, 2vw, 40px) clamp(14px, 2vw, 38px) 0;
}

.lib-title {
  flex: none;
  padding: 0 4px 14px;
  border-bottom: 1px solid var(--line);
  font-size: 22px;
}

.songs-content-box,
.songs-content-box1,
.artists-content-box {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding: 12px 0 calc(12px + var(--video-space));
}

.library-container > .zupe-message {
  flex: none;
  margin-top: 16px;

  &:not([role="alert"]) {
    border-color: var(--line);
    background: rgba(37, 33, 46, 0.45);
    color: var(--muted);
  }
}

.songcard-lib {
  cursor: pointer;
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) 80px 46px;
  gap: 0 18px;
  align-items: center;
  padding: 8px;
  border-radius: 6px;
  transition: background 0.1s linear;

  &:hover {
    background: #3a3549;
  }
}

.imgs {
  display: block;
  border-radius: 3px;
}

.txt-sgcard {
  line-height: 1.4;
}

.stext,
.st {
  color: var(--muted);
  font-size: 14px;
}

.duration {
  text-align: center;
}

.threedots {
  color: var(--cream);
  text-align: center;
}

.artists-content-box {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
  align-content: start;
}

.artistcard-lib {
  padding: 16px;
  border-radius: 6px;
  background: rgba(37, 33, 46, 0.45);
  cursor: pointer;
  transition: background 0.15s linear;

  &:hover {
    background: var(--card);
  }
}

.artistlib-img,
.albumlib-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
}

.artistlib-img {
  border-radius: 50%;
}

.albumlib-img {
  border-radius: 4px;
}

.txt-art-lib {
  padding-top: 12px;
  line-height: 1.4;
  text-align: center;
}

.flexx {
  display: flex;
  gap: clamp(16px, 2vw, 40px);
  align-items: center;
}

.artimg,
.albmimg {
  width: clamp(90px, 13vw, 250px);
  height: auto;
  border-radius: 6px;
}

.artimg {
  border-radius: 50%;
}

.artimgsub,
.albumimgsub {
  font-size: clamp(24px, 2.6vw, 50px);
  line-height: 1.25;
}

.subsub {
  color: var(--muted);
  font-size: 0.7em;
}

@media (max-width: 700px) {
  .songcard-lib {
    grid-template-columns: 48px minmax(0, 1fr) 50px;
    gap: 0 12px;
  }

  .threedots {
    display: none;
  }

  .imgs {
    width: 48px;
  }

  .artists-content-box {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 12px;
  }
}
</style>
