<template>
<div>
    <!-- YouTube requires its player to be visible, at least 200 by 200 pixels, with nothing on top of it -->
    <div class="videobox" :class="{ showvideo: video }"><div id="player"></div></div>
    <div class="playerBox">
      <div class="current-song-img" @click="openthisalbum">
        <img v-if="ressonginfo" :src="cover(ressonginfo.album)" height="90px" width="90px" alt="">
      </div>
      <div class="csong-text-box">
        <div class="csong-text"> <span v-if="ressonginfo">{{ressonginfo.name}}</span><span class="csong-subtext"><span v-if="ressonginfo" @click="openthisart">{{ ressonginfo.artists[0] && ressonginfo.artists[0].name }}</span><a v-if="ressonginfo" class="spotify-link" :href="'https://open.spotify.com/track/' + ressonginfo.id" target="_blank" rel="noopener">Open in Spotify</a></span></div>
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
        <img src="@/assets/img/queueicon.png" height="36px" width="36px" alt="Queue" title="Queue" @click="openqueue">
        </div>
        <div class="lyrics-display-cont">

        </div>
        <div class="volumebtn">
          <img v-if="volumeinp == 0" class="volicon" src="@/assets/img/vol0.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp < 70 && volumeinp > 40" class="volicon" src="@/assets/img/vol2550.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp <= 40 && volumeinp > 0" class="volicon" src="@/assets/img/volumeicon.png" height="36px" width="36px" alt="">
          <img v-if="volumeinp >= 70" class="volicon" src="@/assets/img/vol75100.png" height="36px" width="36px" alt="">
          <div class="slidecontainer">
            <input class="slideer" v-model="volumeinp" type="range" aria-label="Volume" min="0" max="100" value="50">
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
            <p class="queue-empty" v-if="!resqueuenext.length">Your queue is empty.</p>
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

<style scoped lang="scss">
.playerBox {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr) 56px minmax(0, 42%) 56px minmax(0, 1fr);
  grid-template-areas: "art text time controls length options";
  align-items: center;
  height: var(--bar-height);
  background: var(--bar);
  color: white;
}

// YouTube asks for a visible player of at least 200 by 200 pixels that nothing
// covers. It sits in the corner, and --video-space (styles.scss) gives pages room
// to scroll clear of it.
.videobox {
  position: fixed;
  right: calc(var(--rail-width) + 16px);
  bottom: calc(var(--bar-height) + 16px);
  z-index: 31;
  display: none;
  overflow: hidden;
  width: 356px;
  height: 200px;
  background: black;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);

  &.showvideo {
    display: block;
  }

  ::v-deep iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: none;
  }
}

.playererror {
  position: absolute;
  bottom: calc(100% + 12px);
  left: calc(var(--rail-width) + 16px);
  max-width: min(420px, 100vw - 92px);
}

.current-song-img {
  grid-area: art;
  height: 90px;
  cursor: pointer;

  img {
    display: block;
    transition: filter 0.15s linear;
  }

  &:hover img {
    filter: brightness(0.7);
  }
}

.csong-text-box {
  grid-area: text;
  min-width: 0;
  padding: 0 12px;
}

.csong-text > span {
  display: block;
  overflow: hidden;
  line-height: 1.45;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.csong-subtext {
  color: #b9b9b9;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
  transition: color 0.2s linear;

  &:hover {
    color: var(--cream);
  }
}

.spotify-link {
  padding-left: 12px;
  color: #b9b9b9;
  font-size: 12px;

  &:hover {
    color: var(--cream);
  }
}

.cpt,
.dur {
  align-self: end;
  padding-bottom: 12px;
  font-size: 13px;
}

.cpt {
  grid-area: time;
  text-align: right;
}

.dur {
  grid-area: length;
}

.prog-bar-box {
  grid-area: controls;
  display: grid;
  grid-template-rows: 52px 16px;
  grid-template-columns: 1fr 48px 1fr;
  gap: 0 14px;
  align-items: center;
  padding: 0 14px;
  cursor: default;

  img {
    display: block;
    cursor: pointer;
  }
}

#progressbar {
  grid-row: 2;
  grid-column: 1 / -1;
  overflow: hidden;
  height: 4px;
  border-radius: 4px;
  background: #57535f;

  > div {
    height: 100%;
    border-radius: 4px;
    background: var(--cream);
  }
}

.prevskip {
  justify-self: end;
}

.prevskipimg,
.nextskipimg {
  opacity: 0.7;
  transition: opacity 0.1s linear;

  &:hover {
    opacity: 1;
  }
}

.playbuttonfilled img {
  transition: transform 0.1s linear;

  &:hover {
    transform: scale(1.06);
  }
}

.other-options-box {
  grid-area: options;
  display: flex;
  gap: 24px;
  align-items: center;
  justify-content: flex-end;
  padding-right: 30px;
}

.qiconimg img {
  display: block;
  cursor: pointer;
  opacity: 0.8;

  &:hover {
    opacity: 1;
  }
}

.volumebtn {
  display: flex;
  gap: 8px;
  align-items: center;
}

.slidecontainer {
  display: flex;
}

.slideer {
  width: 100px;
  height: 4px;
  border-radius: 4px;
  background: #57535f;
  appearance: none;
  cursor: pointer;
}

.slideer::-webkit-slider-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--cream);
  appearance: none;
}

.slideer::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: none;
  border-radius: 50%;
  background: var(--cream);
}

.queuebox {
  position: fixed;
  right: calc(var(--rail-width) + 16px);
  bottom: calc(var(--bar-height) + var(--video-space) + 16px);
  z-index: 29;
  overflow-y: auto;
  width: 300px;
  max-width: calc(100vw - 2 * var(--rail-width) - 32px);
  height: 400px;
  max-height: calc(100vh - var(--bar-height) - var(--video-space) - 32px);
  border-radius: 6px;
  background: var(--cream);
  color: var(--bar);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);

  &::-webkit-scrollbar-thumb {
    background: var(--card);
  }
}

.queuecard {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 9px 12px;
  border-bottom: 1px solid rgba(23, 21, 28, 0.12);
  cursor: grab;

  &:hover {
    background: rgba(255, 255, 255, 0.35);
  }
}

.queuecard-text {
  min-width: 0;
  font-size: 14px;
  user-select: none;
}

.queue-empty {
  padding: 24px 16px;
  font-size: 14px;
}

.subt {
  font-size: 12px;
  opacity: 0.75;
}

.queueimg {
  flex: none;
  border-radius: 3px;
}

@media (max-width: 1000px) {
  .slidecontainer {
    display: none;
  }

  .other-options-box {
    gap: 12px;
    padding-right: 14px;
  }
}

@media (max-width: 700px) {
  // As small as YouTube allows, to leave more of a phone screen free
  .videobox {
    width: 200px;
  }

  .playerBox {
    grid-template-rows: 54px 58px;
    grid-template-columns: 54px 44px minmax(0, 1fr) 44px auto;
    grid-template-areas:
      "art text text text options"
      "time time controls length length";
  }

  .current-song-img,
  .current-song-img img {
    width: 54px;
    height: 54px;
  }

  .volumebtn {
    display: none;
  }

  .cpt,
  .dur {
    padding-bottom: 4px;
  }

  .prog-bar-box {
    grid-template-rows: 42px 12px;
    grid-template-columns: 1fr 40px 1fr;
    padding: 0 8px;

    .playbuttonfilled img {
      width: 40px;
      height: 40px;
    }
  }
}
</style>
