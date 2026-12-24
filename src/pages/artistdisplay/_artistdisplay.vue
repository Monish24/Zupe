<template>
    <div v-if="!resartistsdetails" class="background-container zupe-message" role="status">{{ error }}</div>
    <div v-else class="background-container">
        <div class="art-img-albums" v-bind:style="background(resartistsdetails)">
            <div class="artist-name-shadow">
                {{resartistsdetails.name}}
            </div>
            <div class="artistsalbums-ad">
                <div class="singles-eps">
                    <div class="singles-eps-txt">
                        Albums &amp; Singles
                    </div>
                    <div class="cards-container">
                    <div class="outer-cont" v-for="res in resartistalbums" :key="res.id" @click="displaythisPls(res.id)">
                    <div class="artistalbum-card" >
                        <div class="artistalbumimg">
                            <img :src="cover(res)" height="178px" width="178px" alt="">
                        </div>
                        <div class="artistalbumname">
                            {{ res.name }}
                        </div>
                    </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="top-results-artist-container">
            <div class="tra-title">
                Top Songs
            </div>
            <div class="art-tracks-card-cont">
                <div class="tracks-artist-card" v-for="(res,index) in resartisttoptracks" :key="res.id" @click="playFrom(index)">
                    <div class="indexno0">  
                <span>{{ index+1 }}</span>
              </div>
              <div class="trackname-container0">
                {{ res.name }}
              </div>
              <div class="track-duration0">
              {{ getTime(res.duration_ms) }}
              </div>
              <div class="track-options0">
                •••
              </div>
                </div>
            </div>
        </div>
        <div class="sim-art-cont">
            <div class="tra-title2">
                Similar Artists
            </div>
            <div class="sim-art-card-cont">
                <div class="sim-art-card" v-for="res in resartistrelatedart" :key="res.id" @click="displayartistPls(res.id)">
                    <div class="sim-art-img-cont">
                        <img class="img" :src="cover(res)" height="360px" width="360px" alt="">
                    </div>
                    <div class="sim-art-name">
                        {{ res.name }}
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
import { background, cover, getTime, message } from "@/helpers";
import type { Album, Artist, Track } from "@/types";

@Component
export default class artistdisplay extends Vue{
    private resartistsdetails: Artist | null = null
    private resartistalbums: Album[] = []
    private resartisttoptracks: Track[] = []
    private resartistrelatedart: Artist[] = []
    private error = ""
    private background = background
    private cover = cover
    private getTime = getTime

    // Runs again when you go straight from one artist to another
    @Watch('$route.params.artistdisplay', { immediate: true })
    private async load(id: string){
        this.resartistsdetails = null
        this.resartistalbums = []
        this.resartisttoptracks = []
        this.resartistrelatedart = []
        this.error = ""
        if (!id) return
        const current = () => id === this.$route.params.artistdisplay
        try {
            const artist = await api.artist(id)
            if (!current()) return
            this.resartistsdetails = artist
        } catch (e) {
            this.error = message(e)
            return
        }
        // One part failing should not empty the others
        api.artistAlbums(id).then((albums) => { if (current()) this.resartistalbums = albums }).catch(console.error)
        api.artistTopTracks(id).then((songs) => { if (current()) this.resartisttoptracks = songs }).catch(console.error)
        api.relatedArtists(id).then((artists) => { if (current()) this.resartistrelatedart = artists }).catch(console.error)
    }
    private displaythisPls(id: string){
        this.$router.push({ path: `/albumdisplay/${encodeURIComponent(id)}` })
    }
    private displayartistPls(id: string){
        this.$router.push({ path: `/artistdisplay/${encodeURIComponent(id)}` })
    }
    private playFrom(index: number){
        vxm.playerStore.playList({ songs: this.resartisttoptracks, index })
    }
}
</script>

<style scoped lang="scss">
.background-container {
  display: grid;
  grid-template-columns: minmax(0, 1.9fr) minmax(0, 1.15fr) minmax(0, 0.97fr);
  height: 100%;
  background: #292534;
}

.background-container.zupe-message {
  display: block;
  padding: 40px;
  border: none;
  border-radius: 0;
}

.art-img-albums {
  overflow-x: hidden;
  overflow-y: auto;
  padding-top: min(24vw, 46vh);
  background-position: top center;
  background-repeat: no-repeat;
  background-size: 100% auto;
}

.artist-name-shadow {
  padding: 60px 24px 14px;
  background: linear-gradient(to bottom, transparent, rgba(23, 21, 28, 0.75));
  font-size: clamp(32px, 3.2vw, 60px);
  line-height: 1.15;
}

.artistsalbums-ad {
  min-height: 60vh;
  background: #292534;
}

.singles-eps {
  padding: 24px clamp(14px, 2vw, 40px);
}

.singles-eps-txt {
  padding-bottom: 20px;
  font-size: 20px;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 24px;
}

.outer-cont {
  padding: 10px;
  border-radius: 6px;
  background: #3d384c;
  cursor: pointer;
  transition: background 0.15s linear;

  &:hover {
    background: var(--card);
  }
}

.artistalbumimg {
  overflow: hidden;
  border-radius: 4px;

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
  }
}

.artistalbumname {
  overflow: hidden;
  padding-top: 8px;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.top-results-artist-container,
.sim-art-cont {
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: var(--video-space);
}

.top-results-artist-container {
  border-right: 1px solid rgba(128, 128, 128, 0.16);
}

.tra-title,
.tra-title2 {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 16px;
  border-bottom: 1px solid var(--line);
  background: #292534;
  font-size: 24px;
  text-align: center;
}

.tracks-artist-card {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) 60px 46px;
  align-items: center;
  height: 46px;
  cursor: pointer;
  transition: 0.1s linear;

  &:hover {
    background: #332e41;
    color: var(--cream);
  }
}

.indexno0,
.track-duration0,
.track-options0 {
  font-size: 14px;
  text-align: center;
}

.indexno0 {
  opacity: 0.7;
}

.trackname-container0 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.track-options0 {
  color: var(--cream);
}

.sim-art-card-cont {
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  padding: 24px;
}

.sim-art-card {
  width: min(100%, 300px);
  cursor: pointer;
}

.sim-art-img-cont {
  overflow: hidden;
  border-radius: 50%;
  aspect-ratio: 1;
}

.img {
  display: block;
  width: 100%;
  height: 100%;
  transition: filter 0.15s linear;

  &:hover {
    filter: blur(5px);
  }
}

.sim-art-name {
  padding-top: 10px;
  font-size: 18px;
  text-align: center;
}

@media (max-width: 1000px) {
  .background-container {
    display: block;
    overflow-y: auto;
    padding-bottom: var(--video-space);
  }

  .top-results-artist-container,
  .sim-art-cont {
    padding-bottom: 0;
  }

  .art-img-albums {
    padding-top: 42vw;
  }

  .artistsalbums-ad {
    min-height: 0;
  }

  .top-results-artist-container {
    border-right: none;
  }

  .tra-title,
  .tra-title2 {
    position: static;
  }

  .sim-art-card-cont {
    flex-direction: row;
    align-items: flex-start;
    overflow-x: auto;
  }

  .sim-art-card {
    flex: none;
    width: 130px;
  }

  .sim-art-name {
    font-size: 14px;
  }
}

@media (max-width: 700px) {
  .cards-container {
    grid-template-columns: repeat(auto-fill, minmax(115px, 1fr));
    gap: 12px;
  }
}
</style>
