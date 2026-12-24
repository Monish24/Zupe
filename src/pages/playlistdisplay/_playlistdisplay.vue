<template>
  <div v-if="!resplaylistsdetails" class="bg zupe-message" role="status">{{ error }}</div>
  <div v-else class="bg">
      <div class="bgblur" v-bind:style="background(resplaylistsdetails)">
      </div>
      <div class="upper-container">
        <div class="outer-info-container"> 
          <div class="inner-img-container">
            <img :src="cover(resplaylistsdetails)" height="240px" width="240px" alt="">
          </div>
          <div class="inner-info-container">
            <div class="title-txt-inner">
              {{ resplaylistsdetails.name }} - {{ resplaylistsdetails.owner.display_name }}
            </div>
            <div class="genre-releasedate"> 
            {{ capitalizeFirstLetter(resplaylistsdetails.type) }} • {{ songs.length }} songs
            </div>
            <div class="sub-txt-inner">
              <span>{{ resplaylistsdetails.description }}</span>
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
        <div class="titles-for-trackcard">
          <div class="trackcard">
            <div class="wrapper">
              <div class="indexno2">  
                <span>#</span>
              </div>
              <div class="trackname2-container">
                Song Name
              </div>
              <div class="trackartist1">
                Artist
              </div>
              <div class="trackartist1">
                Album
              </div>
              <div class="track2-duration">
              Duration
              </div>
            </div>
          </div>
        </div>
        <div class="inner-bottom">
          <div class="trackcard" v-for="(res,index) in songs" :key="res.id">
            <div class="wrapper">
              <div class="indexno2">  
                {{ index+1 }}
              </div>
              <div class="trackname2-container" @click="playFrom(index)">
                {{ res.name }}
              </div>
              <div @click="displayartistPls(res.artists[0] && res.artists[0].id)" class="trackartist">
                {{ res.artists[0] && res.artists[0].name }}
              </div>
              <div @click="displaythisPls(res.album.id)" class="trackartist">
               <span class="ttof">{{ res.album.name }}</span> 
              </div>
              <div class="track2-duration" @click="playFrom(index)">
              {{getTime(res.duration_ms)}}
              </div>
              <div class="track2-options" @click="playFrom(index)">
                •••
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue, Watch } from "vue-property-decorator";
import { vxm } from "@/store";
import { api } from "@/api";
import { capitalizeFirstLetter, background, cover, getTime, message } from "@/helpers";
import type { Playlist, Track } from "@/types";

@Component
export default class playlistdisplay extends Vue{
    private resplaylistsdetails: Playlist | null = null
    private error = ""
    private capitalizeFirstLetter = capitalizeFirstLetter
    private background = background
    private cover = cover
    private getTime = getTime

    // Runs again when you go straight from one playlist to another
    @Watch('$route.params.playlistdisplay', { immediate: true })
    private async load(id: string){
        this.resplaylistsdetails = null
        this.error = ""
        if (!id) return
        try {
            const playlist = await api.playlist(id)
            if (id === this.$route.params.playlistdisplay) this.resplaylistsdetails = playlist
        } catch (e) {
            this.error = message(e)
        }
    }
    private get songs(): Track[] {
        return (this.resplaylistsdetails?.tracks?.items || []).map((item) => item.track)
    }
    private displaythisPls(id: string){
        this.$router.push({ path: `/albumdisplay/${encodeURIComponent(id)}` })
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
}
</script>

<style scoped>

@font-face {
  font-family: "spoof";
  src: url("../../assets/Spoof-Regular.ttf");
  font-weight: 200;
}

.bg{
  font-family: "spoof";
  overflow: hidden; 
  position: relative; 
  left: 30px ;
  width: 1860px;
  height: 890px;
  background: #2e2a3a;
}

.bgblur{
  background-size: 1860px 1860px;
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
  font-family: "spoof";
  color: rgb(192, 191, 191) !important;
  vertical-align: middle;
  text-align: left;
  font-size: 20px;
  height: 35px;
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
  font-family: "spoof";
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
  border-radius: 50px;
  background-color: #ffeea9;
  color: black;
	border: none;
	padding: 0;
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
  overflow-x: hidden !important;
  overflow: scroll;
  height: 490px;
  z-index: 2;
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
  padding-bottom: 50px;
  background: #24212ea2;
  height: 46px;
  z-index: 2;
}

.trackcard:hover{
  color: #ffeea9;
  background: #2f2b3ba2;
}

.wrapper{
  width: 1784px;
  height: 56px;
}

.indexno2{
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  color: white;
  font-size: 14px;
  width: 46px;
  height: 46px;
  transition: 0.1s linear;
}
.trackname2-container{
  color: white;
  display: table-cell;
  vertical-align: middle;
  text-align: left;
  width: 945px;
  height: 46px;
  transition: 0.1s linear;
}

.trackname2-container:hover{
  color: #ffeea9;
}

.trackname2-container:hover ~ .track2-duration{
  color: #ffeea9;
}

.trackname2-container:hover ~ .indexno2{
  color: #ffeea9;
}

.track2-duration{
  color: white;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 80px;
  height: 46px;
  transition: 0.1s linear;
}

.track2-options{
  color: #ffeea9;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 46px;
  height: 46px;
}

.trackartist1{
  text-align: left;
  vertical-align: middle;
  width: 334px;
  display: table-cell;
  color: rgb(255, 255, 255);
}

.trackartist{
  overflow: hidden;
  text-align: left;
  vertical-align: middle;
  width: 334px;
  display: table-cell;
  color: rgb(172, 172, 172);
  transition: 0.1s linear;
  user-select: none;
}

.trackartist:hover{
  color: #ffeea9;
}
</style>