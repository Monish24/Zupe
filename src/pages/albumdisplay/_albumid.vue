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
              {{ resAlbumsdetails.name }} <div>{{ resAlbumsdetails.artists[0] && resAlbumsdetails.artists[0].name }}</div>
            </div>
            <div class="genre-releasedate"> 
             {{capitalizeFirstLetter(resAlbumsdetails.album_type)}} · {{ format(resAlbumsdetails.release_date) }}
            </div>
            <div class="notracks-totaltime">
               {{ resAlbumsdetails.total_tracks }} songs
            </div>
            <div class="sub-txt-inner">
              <span>We don't know much about this album, but we're sure it's great :)</span>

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

<style scoped lang="scss">
.bg {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.bgblur {
  position: absolute;
  top: -20px;
  right: -20px;
  left: -20px;
  height: 400px;
  background-position: center;
  background-size: cover;
  filter: blur(12px);
}

.upper-container {
  position: relative;
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 24px 40px;
  align-items: flex-end;
  height: 380px;
  padding: 40px clamp(16px, 2.4vw, 45px);
  background: rgba(36, 33, 46, 0.22);
}

.outer-info-container {
  display: flex;
  flex: 0 1 900px;
  gap: 24px;
  min-width: 0;
  height: 300px;
  padding: 30px;
  border-radius: 8px;
  background: rgba(46, 42, 58, 0.72);
  box-shadow: 4px 4px 14px rgba(0, 0, 0, 0.35);
}

.inner-img-container {
  flex: none;
  overflow: hidden;
  width: 240px;
  height: 240px;
  border-radius: 8px;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

.inner-info-container {
  overflow: hidden;
  min-width: 0;
  padding-top: 20px;
  text-align: left;
}

.title-txt-inner {
  padding-bottom: 10px;
  color: white;
  font-size: clamp(20px, 1.7vw, 30px);
  line-height: 1.25;
  user-select: none;
}

.genre-releasedate {
  padding-bottom: 8px;
  color: #dcdcdc;
  font-size: 18px;
}

.notracks-totaltime,
.sub-txt-inner {
  padding-bottom: 10px;
  color: #cfcbd8;
  font-size: 14px;
  line-height: 1.4;
}

.buttons-upper {
  display: flex;
  gap: 20px;
  align-items: center;
}

.playbutton {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  border: none;
  border-radius: 50px;
  background: var(--cream);
  cursor: pointer;
  transition: width 0.2s linear;

  &:hover {
    width: 110px;
  }
}

.albums-options {
  width: 50px;
  height: 35px;
  border-radius: 8px;
  background: rgba(46, 42, 58, 0.72);
  color: var(--cream);
  font-size: 20px;
  line-height: 33px;
  text-align: center;
}

.bottom-container {
  position: relative;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  min-height: 0;
  padding-bottom: var(--video-space);
  background: #282432;
}

.bg.zupe-message {
  border: none;
  border-radius: 0;
  background: none;
  padding: 40px;
}

.title-txt-inner {
  cursor: pointer;

  div {
    color: #cfcbd8;
    font-size: 0.75em;
    transition: color 0.1s linear;
  }

  &:hover div {
    color: var(--cream);
  }
}

.trackcard {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) 80px 56px;
  align-items: center;
  min-height: 46px;
  user-select: none;
  transition: 0.1s linear;

  &:hover {
    background: #332e41;
    color: var(--cream);
  }
}

.indexno,
.track-duration,
.track-options {
  font-size: 14px;
  text-align: center;
}

.indexno {
  opacity: 0.7;
}

.trackname-container {
  overflow: hidden;
  padding: 12px 0;
  cursor: pointer;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.track-options {
  padding: 12px 0;
  color: var(--cream);
  cursor: pointer;
}

@media (max-width: 1000px) {
  .upper-container {
    height: auto;
    padding: 20px;
  }

  .bgblur {
    height: 380px;
  }

  .outer-info-container {
    flex-basis: 100%;
    height: auto;
    padding: 16px;
  }

  .inner-img-container {
    width: clamp(96px, 22vw, 180px);
    height: clamp(96px, 22vw, 180px);
  }

  .inner-info-container {
    padding-top: 0;
  }
}

@media (max-width: 700px) {
  .playbutton {
    width: 52px;
    height: 52px;

    img {
      width: 40px;
      height: 40px;
    }
  }
}
</style>
