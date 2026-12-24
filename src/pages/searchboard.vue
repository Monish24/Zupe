<template>
    <div class="search-page">
        <div class="searchbar">
            <input v-model="searchQuery" v-on:input="searchSoon" @keyup.enter="search" class="searchinput" placeholder="Search Songs, Artists, Albums ...">
            <button @click="search" class="searchbtn"><img class="inpboximg" src="@/assets/img/search.png" alt="Search"></button>
            <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
        </div>
        <div class="search-page-container"> 
            <img class="img-bg" src="@/assets/img/zupe_Back.png" alt="">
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

<style scoped lang="scss">
.search-page {
  position: relative;
  height: 100%;
}

.img-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.search-page-container {
  height: 100%;
}

.searchbar {
  position: absolute;
  top: 12px;
  left: 50%;
  z-index: 2;
  width: min(440px, 100% - 32px);
  transform: translateX(-50%);
}

.searchinput {
  width: 100%;
  height: 44px;
  padding: 0 48px 0 20px;
  border: 2px solid transparent;
  border-radius: 500px;
  outline: none;
  background: #685f85;
  color: white;
  font-size: 16px;
  caret-color: white;
  transition: border-color 0.15s linear;

  &::placeholder {
    color: white;
    opacity: 0.85;
  }

  &:focus {
    border-color: var(--cream);
  }

  &:focus::placeholder {
    color: transparent;
  }
}

.searchbtn {
  position: absolute;
  top: 0;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 44px;
  border: none;
  background: none;
  cursor: pointer;
}

.searchbar .zupe-message {
  margin-top: 8px;
}

.wrrap {
  position: absolute;
  top: 68px;
  right: 0;
  bottom: 0;
  left: 0;
  overflow-x: hidden;
  overflow-y: auto;
}

.searched-content-container {
  width: min(1390px, 100% - clamp(32px, 8vw, 160px));
  margin: 0 auto;
  padding-bottom: calc(32px + var(--video-space));

  > div {
    padding: 22px 0 28px;
    border-bottom: 1px solid var(--line);
  }

  > div:last-child {
    border-bottom: none;
  }
}

.searched-c-title {
  padding-bottom: 14px;
  font-size: 18px;
}

.tr-container {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.tr-card {
  position: relative;
  display: flex;
  gap: 18px;
  align-items: center;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  background: var(--card);
  cursor: pointer;
  transition: 0.1s linear;

  &:hover {
    background: #504966;
    color: var(--cream);
  }

  &:nth-child(n + 4) {
    display: none;
  }
}

.tr-inner-card {
  flex: none;
  overflow: hidden;
  width: 112px;
  height: 112px;
  border-radius: 8px;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

.tr-card-info {
  min-width: 0;
  line-height: 1.4;
}

.tr-artist-album {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
}

.bottom-zupe {
  position: absolute;
  right: 16px;
  bottom: 12px;
  color: var(--cream);
  font-size: 12px;
}

.art-container,
.albms-grid {
  display: flex;
  gap: 30px;
  overflow-x: auto;
  padding-bottom: 6px;
}

.art-card {
  flex: none;
  width: 138px;
  cursor: pointer;
}

.art-image-container {
  overflow: hidden;
  width: 138px;
  height: 138px;
  border-radius: 50%;

  img {
    display: block;
  }
}

.art-image-container img,
.albm-img img {
  transition: filter 0.15s linear;
}

.art-card:hover img,
.albms-card:hover img {
  filter: blur(3px);
}

.name-artist {
  padding-top: 8px;
  font-size: 13px;
  text-align: center;
}

.songs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 0 20px;
}

.searched-song-card {
  display: flex;
  gap: 12px;
  align-items: center;
  min-width: 0;
  padding: 10px;
  border-top: 1px solid var(--line);
  cursor: pointer;
  transition: 0.1s linear;

  &:hover {
    background: #3a3549;
    color: var(--cream);
  }
}

.sng-img-container {
  flex: none;
  overflow: hidden;
  width: 40px;
  height: 40px;
  border-radius: 4px;
}

.songinf-sng {
  min-width: 0;
}

.name-sng,
.artist-sng {
  overflow: hidden;
  font-size: 14px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.artist-sng,
.albm-art-subtext {
  font-size: 12px;
  opacity: 0.7;
}

.albms-card {
  flex: none;
  width: 250px;
  cursor: pointer;
}

.albm-img {
  overflow: hidden;
  height: 250px;
  border-radius: 8px;

  img {
    display: block;
  }
}

.albm-info {
  padding-top: 8px;
  font-size: 15px;
  line-height: 1.4;
}

@media (max-width: 1000px) {
  .tr-container {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .tr-card {
    padding: 12px 56px 12px 12px;
  }

  .tr-inner-card {
    width: 72px;
    height: 72px;
  }
}

@media (max-width: 700px) {
  .art-container,
  .albms-grid {
    gap: 16px;
  }

  .art-card {
    zoom: 0.75;
  }

  .albms-card {
    zoom: 0.65;
    font-size: 20px;
  }

  .albms-card .albm-info {
    font-size: 21px;
  }

  .albms-card .albm-art-subtext {
    font-size: 18px;
  }
}
</style>
