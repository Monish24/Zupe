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

.titles-for-trackcard {
  position: sticky;
  top: 0;
  z-index: 1;
  border-bottom: 1px solid var(--line);
  background: #282432;
  font-size: 14px;
}

.wrapper {
  display: grid;
  grid-template-columns: 46px minmax(0, 2.8fr) minmax(0, 1fr) minmax(0, 1fr) 80px 56px;
  gap: 0 8px;
  align-items: center;
  min-height: 50px;
  transition: 0.1s linear;
}

.inner-bottom .wrapper:hover {
  background: #332e41;

  .trackname2-container,
  .indexno2,
  .track2-duration {
    color: var(--cream);
  }
}

.indexno2,
.track2-duration,
.track2-options {
  font-size: 14px;
  text-align: center;
}

.indexno2 {
  opacity: 0.7;
}

.trackname2-container,
.trackartist,
.trackartist1 {
  overflow: hidden;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.inner-bottom .trackname2-container,
.trackartist {
  padding: 14px 0;
  cursor: pointer;
}

.trackartist {
  color: #b4afc2;
  transition: color 0.1s linear;
  user-select: none;

  &:hover {
    color: var(--cream);
  }
}

.track2-options {
  color: var(--cream);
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

  .wrapper {
    grid-template-columns: 34px minmax(0, 1.6fr) minmax(0, 1fr) 68px;
  }

  .wrapper > :nth-child(4),
  .track2-options {
    display: none;
  }
}
</style>
