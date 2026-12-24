<template>
    <div v-if="!resAlbumsdetails" class="bg zupe-message" role="status">{{ error }}</div>
    <div v-else class="bg">
      <div class="bgblur" v-bind:style="background(resAlbumsdetails)">
      </div>
      <div class="upper-container">
        <div class="outer-info-container"> 
          <div class="inner-img-container">
            <img :src="cover(resAlbumsdetails)" height="240px" width="240px" alt="">
          </div>
          <div class="inner-info-container">
            <div @click="displayartistPls(resAlbumsdetails.artists[0] && resAlbumsdetails.artists[0].id)" class="title-txt-inner">
              {{ resAlbumsdetails.name }} -  <div>{{ resAlbumsdetails.artists[0] && resAlbumsdetails.artists[0].name }}</div>
            </div>
            <div class="genre-releasedate"> 
             {{capitalizeFirstLetter(resAlbumsdetails.album_type)}} · {{ format(resAlbumsdetails.release_date) }}
            </div>
            <div class="notracks-totaltime">
               {{ resAlbumsdetails.total_tracks }} songs
            </div>
            <div class="sub-txt-inner">
              <span>We dont know much about this album, but we're sure it's great :)</span>

            </div>
          </div>  
        </div>
        <div class="buttons-upper">
          <button class="playbutton" @click="playFrom(0)"><img src="@/assets/img/playtriangle.png" height="60px" width="60px" alt="Play"></button>
          <button class="playbutton" @click="shuffle"><img src="@/assets/img/shuffle.png" height="48px" width="48px" alt="Shuffle"></button>
          <div class="albums-options">
            •••
          </div>
        </div>
      </div>
      <div class="bottom-container">
        <div class="inner-bottom">
          <div class="trackcard" v-for="(res,index) in songs" :key="res.id">
            <!-- <div class="wrapper"> -->
              <div class="indexno">  
                <span>{{index+1}}</span>
              </div>
              <div class="trackname-container" @click="playFrom(index)">
                {{ res.name }}
              </div>
              <div class="track-duration">
              {{ getTime(res.duration_ms) }}
              </div>
              <div class="track-options" title="Add to library" @click="addToLibrary(res)">
                {{ saved.includes(res.id) ? '✓' : '•••' }}
              </div>
            <!-- </div> -->
          </div>
        </div>
      </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue, Watch } from "vue-property-decorator";
import { vxm } from "@/store";
import { api } from "@/api";
import { background, capitalizeFirstLetter, cover, formatDate, getTime, message } from "@/helpers";
import type { Album, Track } from "@/types";

@Component
export default class albumdisplay extends Vue{
    private resAlbumsdetails: Album | null = null
    private saved: string[] = []
    private error = ""
    private capitalizeFirstLetter = capitalizeFirstLetter
    private background = background
    private cover = cover
    private format = formatDate
    private getTime = getTime

    // Runs again when you go straight from one album to another
    @Watch('$route.params.albumid', { immediate: true })
    private async load(id: string){
        this.resAlbumsdetails = null
        this.error = ""
        if (!id) return
        try {
            const album = await api.album(id)
            if (id === this.$route.params.albumid) this.resAlbumsdetails = album
        } catch (e) {
            this.error = message(e)
        }
    }
    private get songs(): Track[] {
        return this.resAlbumsdetails?.tracks?.items || []
    }
    private displayartistPls(id?: string){
        if (id) this.$router.push({ path: `/artistdisplay/${encodeURIComponent(id)}` })
    }
    private playFrom(index: number){
        vxm.playerStore.playList({ songs: this.songs, index })
    }
    private shuffle(){
        const songs = [...this.songs]
        for (let i = songs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [songs[i], songs[j]] = [songs[j], songs[i]]
        }
        vxm.playerStore.playList({ songs, index: 0 })
    }
    private async addToLibrary(song: Track){
        try {
            await api.addToLibrary(song.id)
            this.saved.push(song.id)
        } catch (e) {
            vxm.playerStore.error = message(e)
        }
    }
}
</script>

<style scoped>
@font-face {
  font-family: "spoof";
  src: url("../../assets/Spoof-Regular.ttf");
  font-weight: 200;
}


.bg{ 
  overflow: hidden;
  position: relative; 
  left: 30px ;
  width: 1860px;
  height: 890px;
  background: #2e2a3a;
}

.bgblur{
  background-size: 100vw 100vw;
  /* background-repeat: no-repeat;
  animation: marquee 30s infinite linear ; */
  filter: blur(10px);
  position: absolute;
  width: 1860px;
  height: 380px;
  z-index: 0;
}

@keyframes marquee {
  0% {
    background-position: 0;
  }
}

.upper-container{
  background: #24212ea2;
  width: 1860px;
  height: 400px;
  padding-left: 45px;
  padding-top: 45px;
}

.outer-info-container{
  display: flex;
  padding-top: 30px;
  padding-left: 30px;
  backdrop-filter: drop-shadow(4px 4px 10px black );
  background: rgba(71, 71, 71, 0.596);
  border-radius: 8px;
  width: 900px;
  height: 300px;
}

.inner-img-container{
  overflow: hidden;
  border-radius: 8px;
  /* border: white solid; */
  width: 240px;
  height: 240px;
}

.inner-info-container{
  width: 596px;
  height: 240px;
  padding-left: 20px;
  padding-top: 30px;
}

.title-txt-inner{
  user-select: none;
  display: flex;
  flex-direction: row;
  gap: 7px ;
  color: rgb(192, 191, 191) !important;
  vertical-align: middle;
  text-align: left;
  font-size: 20px;
  height: 35px;
  transition: 0.1s linear ;
}

.title-txt-inner:hover{
  color: white !important;
}

.genre-releasedate{
  color: rgb(209, 209, 209);
  font-size: 18px;
  height: 30px;
}

.notracks-totaltime{
  color: rgb(189, 189, 189);
  font-size: 14px;
  padding-bottom: 10px;
}

.sub-txt-inner{
  color: rgb(189, 189, 189);
  text-align: left;
  font-size: 14px;
  height: 120px;
}

.buttons-upper{
  padding-left: 40px;
  position: relative;
  top: -70px;
  left: 900px;
  display: flex;
  gap: 20px ;
  height: 70px;
  width: 900px;
}

.playbutton{
  border: rgba(129, 129, 129, 0) 1px solid;
  border-radius: 50px;
  background-color: rgba(71, 71, 71, 0.596);
  color: black;
	font: inherit;
	cursor: pointer;
	outline: none;
  width: 70px;
  height: 70px;
  transition: 0.2s linear;
}


.playbutton:hover{
  width: 150px;
}

.bottom-container{
  overflow: scroll;
  overflow-x: hidden;
  height: 25.789vw;
}

.albums-options{
  background: rgba(71, 71, 71, 0.596);
  border-radius: 8px;
  font-size: 25px;
  position: relative;
  left: 40px;
  top: 30px;
  color: #ffeea9;
  width: 50px;
  height: 35px;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
}

.inner-bottom{
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 4px;
  z-index: 2;
}

.trackcard{
  user-select: none;
  color: white;
  background: #24212ea2;
  height: 46px;
  z-index: 2;
}

.trackcard:hover{
  background: #2f2b3ba2;
  color: #ffeea9;
}

.wrapper{
  height: 2.947vw;
}

.indexno{
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  font-size: 14px;
  width: 2.421vw;
  height: 46px;
}
.trackname-container{
  display: table-cell;
  vertical-align: middle;
  text-align: left;
  width: 84.5vw;
  height: 46px;
}

.track-duration{
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 4.2vw;
  height: 46px;
}

.track-options{
  color: #ffeea9;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 2.421vw;
  height: 46px;
}
</style>