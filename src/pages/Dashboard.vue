<template>
    <div class="dashboard">
        <div class="content-container">
            <div class="mp-profile-container">
                <div class="monthly-playlist-container">
                    <div class="mp-label">
                        <div class="mpl-main-text">
                            YOUR MONTHLY PLAYLIST
                        </div>
                        <div class="mpl-sub-text">
                            This is your monthly playlist that is made
                            especially for you by <span class="Zupe-word">Zupe</span>, made of songs that
                            we think you might love to listen! 
                        </div>
                    </div>
                    <div class="mp-card">
                        <span class="mp-img">
                            <img src="@/assets/img/placeholder.png" height="187px" width="187px" alt="">
                        </span>
                        <div class="mp-text-container">    
                            <span class="mp-main-text">
                                Playlist name<br>
                            </span>
                            <span class="mp-sub-text">
                                Artist name
                            </span> 
                        </div>
                    </div>
                </div>
                <div class="profile-container">
                    <div class="user-info-container">
                        <div class="usnc">
                            <fitty :options="options">
                               <template v-slot:content>       
                                {{ fullname }}
                                </template>
                            </fitty>
                        </div>
                        <div class="secondary-info">
                          {{ librarySize }} {{ librarySize === 1 ? 'song' : 'songs' }} in your library
                        </div>
                    </div>
                    <div class="open-profile">
                      <button class="opBtn" @click="profileopn">Open Profile</button>
                    </div>
                    <div class="profile-picture">
                      <img src="@/assets/img/placeholder.png" height="200px" width="200px" alt="">
                    </div>
                </div>
            </div>
            <div class="cardsgrid-container">
                <div class="cardsgrid-labels">
                    <!-- The styles place the rows by number, so a row the server leaves out makes no gap -->
                    <div v-for="(row, index) in rows" :key="row.key" :class="'cgt' + (index + 1)">
                        <span class="title-txt">{{ row.title }}</span>
                    </div>
                </div>
                <div class="cardsgrid">
                    <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
                    <div v-for="(row, index) in rows" :key="row.key" :class="'cardsgrid-g' + (index + 1)">
                        <div class="cg-container" v-for="res in row.items" :key="res.id" @click="open(row.type, res.id)">
                             <span :class="row.type === 'playlist' ? 'icg' : 'icg1'">
                                 <img v-if="row.type === 'playlist'" :src="cover(res)" height="350px" width="350px" alt="">
                                 <img v-else :src="cover(res)" height="270px" width="270px" alt="">
                             </span>
                             <div class="songinfo-cg">
                                <span class="mp-main-text">
                                  {{ res.name }}<br>
                                </span>
                                <span class="mp-sub-text">
                                  {{ subtitle(row.type, res) }}
                                </span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>       
        <div>

        </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { vxm } from "@/store";
import { api } from "@/api";
import { cover, message } from "@/helpers";
import type { DashboardRow } from "@/types";

@Component
export default class Dashboard extends Vue{
    private rows: DashboardRow[] = []
    private librarySize = 0
    private error = ""
    private cover = cover
    private options = {
        minSize: 1,
        maxSize: 60,
    }

    private get fullname(){
        return vxm.playerStore.user?.fullname || ""
    }
    async created(){
        api.librarySongs().then((songs) => { this.librarySize = songs.length }).catch(console.error)
        try {
            this.rows = (await api.dashboard()).rows
        } catch (e) {
            this.error = message(e)
        }
    }
    private subtitle(type: string, item: any): string {
        if (type === 'album') return item.artists[0]?.name || ""
        if (type === 'playlist') return item.owner.display_name
        return 'Artist'
    }
    private open(type: string, id: string){
        this.$router.push({ path: `/${type}display/${encodeURIComponent(id)}` })
    }
    private profileopn(){
        this.$router.push('/userprofile')
    }
}
</script>

<style scoped lang="scss">
.dashboard,
.content-container {
  height: 100%;
}

.content-container {
  overflow-x: hidden;
  overflow-y: auto;
  padding: 0 clamp(14px, 1.4vw, 26px) var(--video-space);
}

.Zupe-word {
  color: var(--cream);
}

.mp-profile-container {
  display: grid;
  grid-template-columns: minmax(0, 1.36fr) minmax(0, 1fr);
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}

.monthly-playlist-container,
.profile-container {
  display: flex;
  gap: clamp(20px, 2.4vw, 46px);
  padding: 0 clamp(4px, 1.3vw, 25px);
}

.profile-container {
  position: relative;
  justify-content: space-between;
  padding-left: clamp(20px, 2.3vw, 44px);
  border-left: 1px solid var(--line);
}

.mp-label {
  order: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding-top: 12px;
}

.mpl-main-text {
  font-size: clamp(30px, 3.1vw, 60px);
  line-height: 1.15;
}

.mpl-sub-text {
  max-width: 390px;
  font-size: 16px;
  line-height: 1.35;
}

.mp-card {
  flex: none;
  overflow: hidden;
  width: 187px;
  height: 263px;
  border-radius: 5px;
  background: #423f4d;

  img {
    display: block;
  }
}

.mp-text-container {
  height: 76px;
  padding-top: 12px;
  background: #625e70;
  text-align: center;
}

.mp-main-text {
  color: white;
  font-size: 16px;
}

.mp-sub-text {
  color: lightgray;
  font-size: 12px;
}

.user-info-container {
  flex: 1;
  min-width: 0;
  max-width: 377px;
  padding-top: 12px;
}

.usnc {
  font-size: 60px;
}

.secondary-info {
  padding: 10px 0 0 4px;
  font-size: 14px;
}

.open-profile {
  position: absolute;
  bottom: 8px;
}

.opBtn {
  width: 150px;
  height: 36px;
  border: 1px solid var(--cream);
  border-radius: 4px;
  background: transparent;
  color: var(--cream);
  font-size: 16px;
  cursor: pointer;
  transition: 0.1s linear;

  &:hover {
    background: var(--cream);
    color: var(--bg);
  }
}

.profile-picture {
  flex: none;
  align-self: center;
  overflow: hidden;
  width: clamp(110px, 10.4vw, 200px);
  aspect-ratio: 1;
  border-radius: 50%;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

// Titles and card rows sit in two separate lists in the template. Placing both
// on one grid keeps every title level with its own row at any screen size.
.cardsgrid-container {
  display: grid;
  grid-template-columns: clamp(170px, 16.5vw, 310px) minmax(0, 1fr);
}

.cardsgrid-labels,
.cardsgrid {
  display: contents;
}

.zupe-message {
  grid-column: 1 / -1;
  margin: 24px 0;
}

[class^="cgt"] {
  display: flex;
  grid-column: 1;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  border-bottom: 1px solid var(--line);
  text-align: center;
}

.title-txt {
  min-width: 0;
  font-size: clamp(24px, 2.6vw, 50px);
  line-height: 1.3;
  overflow-wrap: anywhere;
}

[class^="cardsgrid-g"] {
  display: flex;
  grid-column: 2;
  gap: clamp(20px, 3.6vw, 69px);
  overflow-x: auto;
  min-height: 370px;
  padding: 52px clamp(8px, 1.8vw, 35px);
  border-bottom: 1px solid var(--line);
  scroll-snap-type: x proximity;
  scroll-padding-left: clamp(8px, 1.8vw, 35px);
}

@for $i from 1 through 11 {
  .cgt#{$i},
  .cardsgrid-g#{$i} {
    grid-row: $i;
  }
}

.cg-container {
  position: relative;
  flex: none;
  overflow: hidden;
  width: 260px;
  height: 266px;
  border-radius: 5px;
  background: #423f4d;
  cursor: pointer;
  scroll-snap-align: start;

  img {
    display: block;
    transition: filter 0.15s linear;
  }

  &:hover img {
    filter: blur(6px) brightness(0.8);
  }
}

.icg {
  position: relative;
  left: -47px;
  display: block;
}

.songinfo-cg {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 79px;
  padding: 12px 12px 0;
  background: rgba(20, 17, 28, 0.55);
  text-align: center;

  span {
    display: block;
    overflow: hidden;
    line-height: 1.4;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

@media (max-width: 1000px) {
  .mp-profile-container {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .profile-container {
    padding-top: 20px;
    padding-left: clamp(4px, 1.3vw, 25px);
    border-top: 1px solid var(--line);
    border-left: none;
  }

  .user-info-container {
    padding-bottom: 60px;
  }
}

@media (max-width: 700px) {
  .mp-card {
    width: 120px;
    height: 186px;

    img {
      width: 120px;
      height: 120px;
    }
  }

  .mp-text-container {
    height: 66px;
  }

  .mpl-main-text {
    font-size: 24px;
  }

  .mpl-sub-text {
    font-size: 14px;
  }

  .cardsgrid-container {
    grid-template-columns: minmax(0, 1fr);
  }

  @for $i from 1 through 11 {
    .cgt#{$i} {
      grid-row: $i * 2 - 1;
    }

    .cardsgrid-g#{$i} {
      grid-row: $i * 2;
      grid-column: 1;
    }
  }

  [class^="cgt"] {
    justify-content: flex-start;
    padding: 24px 4px 0;
    border-bottom: none;

    br {
      display: none;
    }
  }

  [class^="cardsgrid-g"] {
    min-height: 220px;
    padding: 16px 4px 24px;
  }

  .cg-container {
    zoom: 0.65;
  }

  .songinfo-cg {
    height: 92px;
    font-size: 20px;

    .mp-main-text {
      font-size: 21px;
    }

    .mp-sub-text {
      font-size: 18px;
    }
  }
}
</style>
