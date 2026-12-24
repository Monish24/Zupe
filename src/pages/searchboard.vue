<template>
    <div>
        <div class="searchbar">
            <input v-model="searchQuery" v-on:input="searchSoon" @keyup.enter="search" class="searchinput" placeholder="Search Songs, Artists, Albums ...">
            <button @click="search" class="searchbtn"><img class="inpboximg" src="@/assets/img/search.png" alt="Search"></button>
            <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
        </div>
        <div class="search-page-container"> 
            <img class="img-bg" src="@/assets/img/zupe_Back.png" width="1859px" height="830px"  alt="">
        <div class="partiton-left"></div>
        <div class="partition-right"></div>
        <div class="wrrap">
        <div class="searched-content-container" v-if="anyResults">
            <div class="top-results-container">
                <div class="searched-c-title">
                    Top Results
                </div>
                <div class="tr-container">
                    <!-- Loop this -->
                    <div class="tr-card" v-for="res in results.slice(0, 3)" :key="res.id" @click="playthissong(res)">
                        <div class="tr-inner-card">
                           <img :src="cover(res.album)" height="138px" width="138px" alt="">
                        </div>
                        <div class="tr-card-info">
                            <div class="result-name">
                                {{ res.name }}
                                <div class="tr-artist-album">
                                    {{ res.artists[0] && res.artists[0].name }} • {{ res.album.name }}
                                </div>
                            </div> 
                        </div>
                        <div class="bottom-zupe">
                            Zupe
                        </div>
                    </div>
                </div>
            </div>
            <div class="searched-artists-container">
                <div class="searched-c-title">
                    Artists
                </div>
                <div class="art-container">
                    <div class="art-card" v-for="(res) in resultsArtists" :key="res.id" @click="displayartistPls(res.id)">
                        <div class="art-image-container">
                            <img :src="cover(res)" width="138px" height="138px" alt="">
                        </div>
                        <div class="name-artist">
                            {{ res.name }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="searched-songs-container">
                <div class="searched-c-title">
                    Songs
                </div>
                <div class="songs-grid">
                    <div class="searched-song-card" v-for="res in results.slice(3)" :key="res.id" @click="playthissong(res)">
                        <div class="sng-img-container">
                            <img :src="cover(res.album)" height="40px" width="40px" alt="">
                        </div>
                        <div class="songinf-sng">
                            <div class="name-sng">
                                {{ res.name }}
                                <div class="artist-sng">
                                    {{ res.artists[0] && res.artists[0].name }} 
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
                </div>          
            <div class="searched-albums-container">
                <div class="searched-c-title">
                    Albums
                </div>
                <div class="albms-grid">
                    <div class="albms-card" v-for="res in resultsAlbums" :key="res.id" @click="displaythisPls(res.id)">
                        <div class="albm-img">
                            <img :src="cover(res)" height="250px" width="250px" alt="">
                        </div>
                        <div class="albm-info">
                            {{ res.name }} - {{ res.album_type }}
                            <div class="albm-art-subtext">
                                {{ res.artists[0] && res.artists[0].name }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="searched-playlists-container">
                <div class="searched-c-title">
                    Playlists
                </div>
                <div class="albms-grid">
                    <div class="albms-card" v-for="res in resultsPlaylists" :key="res.id" @click="displaylistPls(res.id)">
                        <div class="albm-img">
                            <img :src="cover(res)" height="250px" width="250px" alt="">
                        </div>
                        <div class="albm-info">
                            {{ res.name }}   
                            <div class="albm-art-subtext">
                                {{ res.owner.display_name }}
                            </div>
                        </div>
                    </div>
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
import { cover, message } from "@/helpers";
import type { Album, Artist, Playlist, Track } from "@/types";

@Component
export default class searchboard extends Vue{
    private searchQuery = ""
    private results: Track[] = []
    private resultsArtists: Artist[] = []
    private resultsAlbums: Album[] = []
    private resultsPlaylists: Playlist[] = []
    private error = ""
    private searchCount = 0
    private timer = 0
    private cover = cover

    // Wait for a pause in the typing before searching
    private searchSoon(){
        clearTimeout(this.timer)
        this.timer = window.setTimeout(this.search, 350)
    }
    private async search(){
        clearTimeout(this.timer)
        const count = ++this.searchCount
        const query = this.searchQuery.trim()
        if (!query) return
        this.error = ""
        // Ignore the answers if a newer search has started
        const show = <T>(answer: Promise<T[]>, set: (found: T[]) => void) =>
            answer.then((found) => { if (count === this.searchCount) set(found) })
                .catch((e) => { if (count === this.searchCount) this.error = message(e) })
        await Promise.all([
            show(api.searchTracks(query), (found) => { this.results = found }),
            show(api.searchArtists(query), (found) => { this.resultsArtists = found }),
            show(api.searchAlbums(query), (found) => { this.resultsAlbums = found }),
            show(api.searchPlaylists(query), (found) => { this.resultsPlaylists = found }),
        ])
    }
    private get anyResults(){
        return this.results.length || this.resultsArtists.length || this.resultsAlbums.length || this.resultsPlaylists.length
    }
    private displaythisPls(id: string){
        this.$router.push({ path: `/albumdisplay/${encodeURIComponent(id)}` })
    }
    private displaylistPls(id: string){
        this.$router.push({ path: `/playlistdisplay/${encodeURIComponent(id)}` })
    }
    private displayartistPls(id: string){
        this.$router.push({ path: `/artistdisplay/${encodeURIComponent(id)}` })
    }
    private playthissong(song: Track){
        vxm.playerStore.playList({ songs: [song], index: 0 })
    }
}
</script>

<style scoped>

@font-face {
  font-family: "spoof";
  src: url("../assets/Spoof-Regular.ttf");
  font-weight: 200;
}


.search-page-container{
    color: white;
    overflow-y: scroll;
    width: 1859px;
    height: 830px;
    position: relative;
    left: 22px;
    top: 70px;
}

.img-bg{
    position: fixed;
}

/* .partition-left{

}

.partition-right{

} */

.searchbar{
    position: absolute;
    top: 10px;
    left: 764px;
}

.searchinput:focus{
    outline: none;
}

.searchinput{
    font-size: 16px;
    font-family: "spoof";
    color: white;
    background-color: #685f85;
    width: 364px;
    height: 40px;
    border-radius: 500px;
    border: none;
    padding-left: 10px;
    z-index: 0;
    caret-color: white;
}

.searchinput::placeholder{
    color: white;
    font-family: "spoof";
    font-size: 16px;
}

input:focus::placeholder {
  color: transparent;
}

.searchbtn{
    width: 30px;
    height: 30px;
    position: absolute;
    top: 7px;
    left: 325px;
    background: none;
	color: inherit;
	border: none;
	padding: 0;
	font: inherit;
	cursor: pointer;
	outline: inherit;
}

.wrrap{
    overflow: scroll;
    width: 90vw;
}

.searched-content-container{
    margin-bottom: 50px !important;
    display: flex;
    flex-direction: column;
    gap: 34px;
    width: 1390px;
    height: 1500px;
    position: relative;
    left: 217px;
    z-index: 1;
}

.top-results-container{
    border-bottom: solid #3f3a50 1px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 250px;

}

.searched-c-title{
    font-size: 17px;
    height: 22px;
}

.tr-container{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 28px;
    width: 1378px;
    height: 200px;
}

.tr-card{
    background: #453f58;
    border-radius: 8px;
    width: 441px;
    height: 152px;
    padding-left: 20px;
    padding-top: 21px;
    transition: 0.1s linear;
}

.tr-card:hover{
    color: #ffeea9;
}

.tr-inner-card{
    overflow: hidden;
    border-radius: 8px;
    background: inherit;
    width: 112px;
    height: 112px;
}

.tr-card-info{
    user-select: none;
    display: table-cell;
    vertical-align: middle;
    width: 275px;
    height: 100px;
    position: relative;
    top: -105px;
    left: 130px;
}

.tr-artist-album{
    color: #FFFFFFA3;
    font-size: 12px;
}

.bottom-zupe{
    color: #ffeea9;
    position: relative;
    top: -110px;
    left: 380px;
    font-size: 12px;
}

.searched-artists-container{
    border-bottom: solid #3f3a50 1px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 250px;
}

.art-container{
    overflow: hidden;
    position: relative;
    left: 20px;
    display: flex;
    flex-flow: row;
    gap: 30px;
    width: 1336px;
    height: 200px;
}

.art-card{
    width: 140px;
    height: 155px; 
}

.art-image-container{
    overflow: hidden;
    width: 138px;
    height: 138px;
    border-radius: 50%;
    transition: 0.1s linear;
}

.art-image-container:hover{
    filter: blur(3px);
}

.name-artist{
    font-size: 13px;
    text-align: center;
}

.searched-songs-container{
    border-bottom: solid #3f3a50 1px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 270px;
}

.songs-grid{
    display: grid;
    grid-auto-flow: row;
    grid-template-columns: auto auto auto auto;
    grid-column-gap: 20px;
    width: 1377px;
    height: 220px;
}

.searched-song-card{
    border-top: solid #3f3a50 1px;
    width: 330px;
    height: 60px;
    padding-top: 10px;
    padding-left: 10px;
    transition: 0.1s linear;
}

.searched-song-card:hover{
    color: #ffeea9;
}

.sng-img-container{
    overflow: hidden;
    border-radius: 4px;
    width: 40px;
    height: 40px;
}

.sng-img-container:hover{
    filter: blur(1px);
}

.songinf-sng{
    user-select: none;
    position: relative;
    width: 290px;
    top: -37px;
    left: 50px;
}

.name-sng{
    font-size: 13px;
}

.artist-sng{
    opacity: 0.7;
    font-size: 12px;
}

.searched-albums-container{
    overflow: hidden;
    border-bottom: solid #3f3a50 1px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 390px;
}

.albms-grid{
    position: relative;
    left: 7px;
    display: flex;
    flex-direction: row;
    gap: 30px;
    width: 1370px;
    height: 280px;
}

.albms-card{
    width: 250px;
    height: 280px;
}

.albm-img:hover{
    filter: blur(5px);
}

.albm-img{
    overflow: hidden;
    border-radius: 8px;
    width: 250px;
    height: 250px;
    transition: 0.1s linear;
}


.albm-art-subtext{
    opacity: 0.7;
    font-size: 12px;
}

.searched-playlists-container{
    margin-top: -20px !important;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 350px;
}
</style>