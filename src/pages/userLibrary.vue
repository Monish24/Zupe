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
                    <span v-if="showSongs">Songs - {{ libsongslist.length }}</span><span v-if="showArtists">Artists - {{libartistslist.length}}</span><span v-if="showAlbums">Albums - {{ libalbumslist.length }}</span><span v-if="showArtistSongs" class="flexx"><img class="artimg" width="250vw" :src="cover(openartist)" alt=""> <div class="artimgsub">{{ openartist && openartist.artistname }}</div></span><span v-if="showAlbumSongs" class="flexx"><img class="albmimg" width="250vw" :src="cover(openalbum)" alt=""> <div class="albumimgsub">{{ openalbum && openalbum.albumname }} <br> <div class="subsub">{{ openalbum && openalbum.artistname }}</div></div></span>
                </div>
                <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
                <div v-else-if="!libsongslist.length" class="zupe-message">Nothing here yet. Open an album and press ••• next to a song to save it.</div>
                <div class="songs-content-box" v-if="showSongs">
                    <div class="songcard-lib" v-for="(res, index) in libsongslist" :key="res.id" @click="playFrom(libsongslist, index)">
                        <div class="img-songcard">
                            <img class="imgs" :src="cover(res.album)" width="60vw" alt="">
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
                            <img class="artistlib-img" :src="cover(res)" width="200vw" alt="">
                        </div>
                        <div class="txt-art-lib">
                            {{res.artistname}}
                        </div>
                    </div>
                </div>
                <div class="artists-content-box" v-if="showAlbums">
                    <div class="artistcard-lib" v-for="res in libalbumslist" :key="res.id" @click="openalbmSongs(res.id)">
                        <div>
                            <img class="albumlib-img" :src="cover(res)" width="200vw" alt="">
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
                            <img class="imgs" :src="cover(res.album)" width="60vw" alt="">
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
                            <img class="imgs" :src="cover(res.album)" width="60vw" alt="">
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

<style scoped>

.main-lib{
    font-family: "spoof";
    margin-left: 1.55vw !important;
    width: 96.9vw;
    height: 90.85vh;
}

.options-for-lib{
    display: flex;
    background-color: #25212e;
    height: 5vh;
}

.songs-lib{
    padding-top: 0.5vw;
    font-size: 1vw;
    color: #ffeea9;
    text-align: center;
    width: 32.3vw;
    transition: 0.1s linear;
}

.library-container{
    color: white;
    font-size: 1.2vw;
    padding-left: 2vw;
    padding-right: 2vw;
    padding-top: 5vw;
    margin-left: 0vw !important;
    width: 96.9vw;
    height: 85.85vh;
}

.lib-title{
    padding-left: 1vw;
    padding-bottom: 0.5vw !important;
    border-bottom: 1px rgba(161, 161, 161, 0.274) solid;
}

.songs-content-box{
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1vw;
    margin-top: 1vw !important;
    height: 69.9vh;
}

.songs-content-box1{
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1vw;
    margin-top: 1vw !important;
    height: 39.6vh;
}

.songcard-lib{
    font-size: 16px;
    display: flex;
    flex-direction: row;
}

.txt-sgcard{
    padding-top: 0.6vw;
    display: flex;
    flex-direction: column;
    width: 70vw;
    margin-left: 1vw !important;
}

.stext{
    color: grey;
    font-size: 14px;
}

.duration{
    padding-top: 1vw;
    width: 17vw;
}

.threedots{
    padding-top: 1vw;
}

.imgs{
    border-radius: 3px;
}

.artists-content-box{
    display: grid;
    grid-auto-flow: row;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
    margin-top: 1vw !important;
}

.artistcard-lib{
    background: #25212e60;
    border-radius: 5px;
    /* border: 1px white solid; */
    width: 12vw;
    height: 29vh;
    /* padding-top: 0.5vw;
    padding-left: 0.8vw; */
}

.artistlib-img{
    margin-top: 0.5vw !important;
    margin-left: 0.8vw !important;
    border-radius: 50%;
}

.txt-art-lib{
    font-size: 16px;
    text-align: center;
}

.st{
    color: grey;
    font-size: 13px;
}

.albumlib-img{
    margin-top: 0.8vw !important;
    margin-left: 0.8vw !important;
    border-radius: 2px;
}

.artimg{
    border-radius: 50%;
    margin-bottom: 4vw !important;
}
.flexx{
    display: flex;
}
.artimgsub{
    font-size: 50px;
    margin-left: 2vw !important;
    margin-top: 5vw !important;
}

.albmimg{
    border-radius: 6px;
    margin-bottom: 4vw !important;
}

.albumimgsub{
    font-size: 50px;
    margin-left: 2vw !important;
    margin-top: 3.5vw !important;
}

.subsub{
    font-size: 40px;
    color: grey;
}
</style>