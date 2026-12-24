<template>
<div>
    <!-- YouTube requires its player to be visible, at least 200 by 200 pixels, with nothing on top of it -->
    <div class="videobox" :class="{ showvideo: video }"><div id="player"></div></div>
    <div class="playerBox">
      <div class="current-song-img" @click="openthisalbum">
        <img v-if="ressonginfo" :src="cover(ressonginfo.album)" height="90px" width="90px" alt="">
      </div>
      <div class="csong-text-box">
        <div class="csong-text"> <span v-if="ressonginfo">{{ressonginfo.name}}</span><span v-if="!ressonginfo"></span> <br> <span class="csong-subtext"><span v-if="ressonginfo" @click="openthisart">{{ ressonginfo.artists[0] && ressonginfo.artists[0].name }}</span></span></div>
      </div>
      <div v-if="error" class="zupe-message playererror" role="alert">{{ error }}</div>
      <div class="cpt">
         <span v-if="currentpt != 0">{{ clock(time) }}</span> 
        </div>
      <div class="prog-bar-box">
        
        <div id="progressbar">
          <div v-bind:style="{ width: currentpt + '%' }"></div> 
        </div>
        
        <div class="prevskip">
        <img class="prevskipimg" src="@/assets/img/prevskip.png" height="40px" width="40px" @click="prevsongplay" alt="Previous song">
        </div>
        <div class="playbuttonfilled">
          <img @click="playsong" v-if="!songplaying" src="@/assets/img/playbtnfilled.png" height="48px" width="48px" alt="Play">
          <img @click="pausesong" v-if="songplaying" src="@/assets/img/pausebtn.png" height="48px" width="48px" alt="Pause">
        </div>
        <div class="nextskip">
        <img class="nextskipimg" src="@/assets/img/nextskip.png" height="40px" width="40px" alt="Next song" @click="nextsongplay">
      </div>
      </div>
      <div class="dur">
          <span v-if="duration != 0">{{ clock(duration) }}</span>
      </div>
      
      <div class="other-options-box">
        <div class="qiconimg">
        <img src="@/assets/img/queueicon.png" height="36px" width="36px" alt="Queue" @click="openqueue">
        </div>
        <div class="lyrics-display-cont">

        </div>
        <div class="volumebtn">
          <img v-if="volumeinp == 0" class="volicon" src="@/assets/img/vol0.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp < 70 && volumeinp > 40" class="volicon" src="@/assets/img/vol2550.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp <= 40 && volumeinp > 0" class="volicon" src="@/assets/img/volumeicon.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp >= 70" class="volicon" src="@/assets/img/vol75100.png" height="36px" width="36px" alt="">
          <div class="slidecontainer">
            <input class="slideer" v-model="volumeinp" type="range" min="0" max="100" value="50">
          </div>
        </div>
      </div>
    </div>
    <transition
                name="custom-fade"
                enter-active-class="animate__animated animate__slideInUp"
                leave-active-class="animate__animated animate__slideOutDown"
              > 
        <div class="queuebox" v-if="open">
          <div class="queuecard-container">
            <draggable v-model="resqueuenext">
            <div class="queuecard" v-for="res in resqueuenext" :key="res.id">
              <img class="queueimg" :src="cover(res.album)" height="50px" width="50px" alt="">
              <div class="queuecard-text">
                {{ res.name }}<br>
                <span class="subt">{{ res.artists[0] && res.artists[0].name }}</span>
              </div>
            </div>
            </draggable>
          </div>
        </div>
        </transition>
    </div>
</template>

<script lang="ts">
import { Vue, Component, Watch } from "vue-property-decorator";
import YTPlayer from 'yt-player'
import draggable from 'vuedraggable'
import { vxm } from "@/store";
import { cover, getTime } from "@/helpers";
import type { Track } from "@/types";

@Component({
  components: { draggable },
})
export default class songplaybar extends Vue {
  private time = 0
  private duration = 0
  private volumeinp = 50
  private songplaying = false
  private open = false
  private cover = cover

  // Not reactive on purpose: Vue should not look inside the YouTube player
  private player!: YTPlayer

  private get ressonginfo(): Track | null { return vxm.playerStore.songINFO }
  private get error(){ return vxm.playerStore.error }
  private get video(){ return vxm.playerStore.video }
  private get currentpt(){ return this.duration ? (this.time / this.duration) * 100 : 0 }
  private get resqueuenext(): Track[] { return vxm.playerStore.queuenext }
  private set resqueuenext(songs: Track[]) { vxm.playerStore.queuenext = songs }

  mounted(){
    this.player = new YTPlayer('#player', { width: 356, height: 200, related: false })
    this.player.setVolume(this.volumeinp)
    this.player.on('playing', () => {
      this.songplaying = true
      this.duration = this.player.getDuration()
    })
    this.player.on('paused', () => { this.songplaying = false })
    this.player.on('timeupdate', (seconds: number) => { this.time = seconds })
    this.player.on('ended', () => {
      this.songplaying = false
      this.nextsongplay()
    })
    this.player.on('unplayable', () => {
      vxm.playerStore.error = "YouTube won't play this video here. Try another song."
      this.songplaying = false
    })
    this.player.on('error', () => {
      vxm.playerStore.error = "Can't reach YouTube"
      this.songplaying = false
    })
  }
  beforeDestroy(){
    this.player.destroy()
  }

  @Watch('video')
  private async loadvideo(){
    this.time = 0
    this.duration = 0
    if (!this.video) return this.player.stop()
    // YouTube only allows a video to start by itself once it can be seen
    await this.$nextTick()
    this.player.load(this.video.id, true)
  }

  private openthisalbum(){
    if (this.ressonginfo) this.$router.push({ path: `/albumdisplay/${encodeURIComponent(this.ressonginfo.album.id)}` })
  }
  private openthisart(){
    const artist = this.ressonginfo?.artists[0]
    if (artist) this.$router.push({ path: `/artistdisplay/${encodeURIComponent(artist.id)}` })
  }
  private clock(seconds: number){
    return getTime(seconds * 1000)
  }
  private openqueue(){
    this.open = !this.open
  }
  private nextsongplay(){
    vxm.playerStore.nextSong()
  }
  private prevsongplay(){
    vxm.playerStore.previousSong()
  }

  @Watch('volumeinp')
  private volset(){
    this.player.setVolume(Number(this.volumeinp))
  }
  private playsong(){
    if (this.video) this.player.play()
  }
  private pausesong(){
    this.player.pause()
  }
}
</script>
  
<style>
@font-face {
  font-family: "spoof";
  src: url("../assets/Spoof-Regular.ttf");
  font-weight: 200;
}
.playerBox{
  font-family: "spoof";
  display: flex;
  flex-direction: row;
  width: 100vw;
  height: 90px;
  background: #17151c;
  position: absolute;
  bottom: 0px;
  z-index: 30;
}

.videobox{
  display: none;
  position: fixed;
  left: 30px;
  bottom: 90px;
  width: 356px;
  height: 200px;
  z-index: 31;
  background: black;
}

.videobox iframe{
  border: none;
}

.videobox.showvideo{
  display: block;
}

.playererror{
  position: absolute;
  left: 100px;
  bottom: 4px;
  font-size: 12px;
}

.current-song-img{
  width: 90px;
  height: 90px;
  transition: 00.1s linear;
}

.current-song-img:hover{
  filter: blur(5px);
}

.csong-text{
  position: relative;
  top: 25px;
  color: white;
  position: relative;
  left: 10px;
  width: 300px;
}

.csong-subtext{
  user-select: none;
  color: rgb(185, 185, 185);
  transition: 0.2s linear;
}

.csong-subtext:hover{
  color: #ffeea9;
}

.prog-bar-box{
  margin-left: 10px !important;
  width: 50%;
  display: flex;
  justify-content: center;
  align-content: center;
  flex-wrap: wrap;
}

.other-options-box{
  display: flex;
  gap: 40px;
  position: absolute;
  right: 30px;
}

.qiconimg{
  position: relative;
  top: 15px;
  z-index: 10000;
}

.volicon{
  position: relative;
  left: 30px;
  top: 10px;
}

.volumebtn{
  position: relative;
  top: 5px;
}

#progressbar2 {
  background-color: rgb(116, 116, 116) ;
  border-radius: 13px;
  width: 102px;
  /* (height of inner div) / 2 + padding */
  transition: 0.1s linear;
}

#progressbar2>div {
  background-color: #ffeea9;
  width: 50%;
  /* Adjust with JavaScript */
  height: 3px;
  border-radius: 20px;
}

.cpt{
  color: white;
  position: relative;
  top: 58px;
  left: 54px;
}

.dur{
  color: white;
  position: relative;
  top: 58px;
  right: 54px;
}

.slideer{
  background: grey;
  width: 100px;
  height: 3px;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}

.slideer::-webkit-slider-thumb{
  -webkit-appearance: none; 
  appearance: none;
  border-radius: 50%;
  width: 5px;
  height: 5px;
  background: #ffeea9;
  cursor: pointer;
}

.slideer::-webkit-slider-thumb:hover{
  width: 10px;
  height: 10px;
}

#progressbar {
  height: 2px;
  position: absolute;
  bottom: 20px;
  background-color: rgb(116, 116, 116) ;
  border-radius: 13px;
  width: 42%;
}

#progressbar>div {
  background-color: #ffeea9;
  height: 3px;
  border-radius: 20px;
}

.playbuttonfilled{
  position: absolute;
  bottom: 30px;
}

.nextskip{
  position: relative;
  left: 40px;
  bottom: 12px;
}

.nextskipimg{
  opacity: 0.7;
  transition: 0.1s linear;
}

.nextskipimg:hover{
  opacity: 1;
}

.prevskip{
  position: relative;
  right: 40px;
  bottom: 12px;
}

.prevskipimg{
  opacity: 0.7;
  transition: 0.1s linear;
}

.prevskipimg:hover{
  opacity: 1;
}

.queuebox{
  font-family: "spoof";
  border-radius: 4px;
  position: absolute;
  top: 490px;
  left: 1540px;
  width: 300px;
  height: 400px;
  background: #ffeea949;
  backdrop-filter: blur(5px);
  overflow-y:auto;
  z-index: 29;
}

.queuecard{
  padding-top: 10px;
  padding-left: 10px;
  gap: 10px;
  display: flex;
  flex-direction: row;
  height: 69px;
  background-color: rgba(226, 226, 226, 0.253);  
  backdrop-filter: blur(5px);
}
.queuecard-text{
  user-select: none;
  text-overflow: ellipsis;
  font-size: 14px;
  padding-top: 4px;
  display: table-cell;
  vertical-align: middle;
  color: #17151c;
}

.subt{
  font-size: 12px;
}

.queueimg{
  border-radius: 2px;
}
</style>
