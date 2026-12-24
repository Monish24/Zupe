<template>
    <div class="dashboard">
        <div class="content-container">
            <div class="partitions">
                <div class="partition-mp-profile"></div>
                <div class="partition-top"></div>
                <div v-if="rows.length > 1" class="partition-1-2"></div>
                <div v-if="rows.length > 2" class="partition-2-3"></div>
                <div v-if="rows.length > 3" class="partition-3-4"></div>
                <div v-if="rows.length > 4" class="partition-4-5"></div>
                <div v-if="rows.length > 5" class="partition-5-6"></div>
                <div v-if="rows.length > 6" class="partition-6-7"></div>
                <div v-if="rows.length > 7" class="partition-7-8"></div>
                <div v-if="rows.length > 8" class="partition-8-9"></div>
                <div v-if="rows.length > 9" class="partition-9-10"></div>
                <div v-if="rows.length > 10" class="partition-10-11"></div>
            </div>
            <div class="mp-profile-container">
                <div class="monthly-playlist-container">
                    <div class="mp-label">
                        <div class="mpl-main-text">
                            YOUR MONTHLY PLAYLIST
                        </div>
                        <div class="mpl-sub-text">
                            This is your monthly playlist that is made <br>
                            especially for you by <span class="Zupe-word">Zupe</span>, made of songs that <br>
                            We think you might love to listen! 
                        </div>
                    </div>
                    <div class="mp-card">
                        <span class="mp-img">
                            <img src="@/assets/img/placeholder.png" height="187px" width="187px">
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
                      <img src="@/assets/img/placeholder.png" height="200px" width="200px" alt="PP">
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

<style scoped>
@font-face {
  font-family: "spoof";
  src: url("../assets/Spoof-Regular.ttf");
  font-weight: 200;
}

img{
    user-select: none;
}

.dashboard{
    overflow-x: hidden;
    width: 1900px;
    height: 896px;
    background: #2e2a3a !important;
}

.content-container{
    background-color: #2e2a3a !important;
    overflow-x: hidden;
    overflow-y: scroll;
    display: block;
    width: 1859px;
    height: 896px;
    position: fixed;
    top: 0px;
    left: 30px;
}

.Zupe-word{
    color: #ffeea9;
}

.partition-mp-profile{
    -webkit-transform: rotate(90deg);
    -moz-transform: rotate(90deg);
    -o-transform: rotate(90deg);
    -ms-transform: rotate(90deg);
    transform: rotate(90deg);
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 275px;
    height: 0px;
    position: relative;
    top: 156px;
    left: 900px;
    z-index: 0;
}

.partition-top{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 310px;
    left: 25px;
    z-index: 0;
}

.partition-1-2{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 682px;
    left: 25px;
    z-index: 0;
}

.partition-2-3{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 1073px;
    left: 25px;
    z-index: 0;
}

.partition-3-4{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 1460px;
    left: 25px;
    z-index: 0;
}

.partition-4-5{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 1849px;
    left: 25px;
    z-index: 0;
}

.partition-5-6{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 2243px;
    left: 25px;
    z-index: 0;
}

.partition-6-7{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 2629px;
    left: 25px;
    z-index: 0;
}

.partition-7-8{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 3027px;
    left: 25px;
    z-index: 0;
}

.partition-8-9{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 3413px;
    left: 25px;
    z-index: 0;
}

.partition-9-10{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 3809px;
    left: 25px;
    z-index: 0;
}

.partition-10-11{
    padding-right: 20px;
    border-top: 1px solid #453f57;
    background: white;
    width: 1808px;
    height: 0px;
    position: relative;
    top: 4199px;
    left: 25px;
    z-index: 0;
}

.mp-profile-container{
    display: flex;
    position: relative;
    top: 0px;
    left: 0px;
    width: 1859px;
    height: 320px;
}

.cardsgrid-container{
    display: flex;
    position: relative;
    top: 0px;
    left: 0px;
    width: 1859px;
    height: 3000px;
}

.cardsgrid-labels{
    align-items: center;
    position: relative;
    top: 0px;
    left: -20px;
    width: 300px;
    height: 3000px;
}

.title-txt{
    font-family: "spoof";
    color: white;
    font-size: 50px;
    text-align: center;
    align-self: center;
    position: relative;
    top: 30px;
    left: 0px;
}

.cgt1{
    text-align: center;
    position: relative;
    top: 70px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt2{
    text-align: center;
    position: relative;
    top: 190px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt3{
    text-align: center;
    position: relative;
    top: 336px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt4{
    text-align: center;
    position: relative;
    top: 473px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt5{
    text-align: center;
    position: relative;
    top: 618px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt6{
    text-align: center;
    position: relative;
    top: 770px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt7{
    text-align: center;
    position: relative;
    top: 907px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt8{
    text-align: center;
    position: relative;
    top: 1013px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt9{
    text-align: center;
    position: relative;
    top: 1200px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt10{
    text-align: center;
    position: relative;
    top: 1360px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cgt11{
    text-align: center;
    position: relative;
    top: 1500px;
    left: 30px;
    width: 297px;
    height: 250px;
}

.cardsgrid{
    position: relative;
    margin-top: 24px;
    margin-left: 60px;
    top: 0px;
    left: 0px;
    width: 1605px;
}

.mp-label{
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 727px;
    height: 240px;
    position: absolute;
    top: 14px;
    left: 280px;
}

.mpl-main-text{
    font-family: "spoof";
    font-size: 60px;
    color: white;
}

.mpl-sub-text{
    padding-left: 10px;
    font-family: "spoof";
    font-size: 16px;
    color: white
}

.mp-card{
    overflow: hidden;
    background: #423F4D;
    border-radius: 5px;
    margin-top: 12.5px;
    margin-left: 60px;
    display: flex;
    width: 187px;
    height: 263px;
    position: relative;
    top: 10px;
    left: 50px;
}

.mp-text-container{
    padding-top: 9px;
    text-align: center;
    color: white;
    font-family: "spoof";
    align-items: center;
    width: 187px;
    height: 80px;
    position: absolute;
    top: 187px;
    background: #817F88;
}

.mp-main-text{
    vertical-align: middle;
    position: relative;
    font-size: 16px;
    color: white;
}

.mp-sub-text{
    vertical-align: middle;
    position: relative;
    font-size: 12px;
    color: lightgray;
}

.user-info-container{
    width: 377px;
    height: 260px;
    position: absolute;
    top: 14px;
    left: 1080px;
}

.usnc{
    color: white;
    display: flex;
    font-size: 60px;
    font-family: "spoof";
}

.secondary-info{
  width: 360px;
  height: 24px;
  font-family: "spoof";
  font-size: 14px;
  color: white;
  position: relative;
  top: 10px;
  left: 5px;
}

.opBtn{
  position: relative;
  top: 220px;
  left: 893px;
  background-color: grey;
  border: none;
  color: #2e2a3a;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  font-family: "spoof";
  border-radius: 3px;
  width: 150px;
  height: 30px;
  transition: 0.1s linear;
}

.opBtn:hover{
    background-color: #ffeea9;
}

.profile-picture{
  width: 200px;
  height: 200px;
  position: absolute;
  left: 1550px;
  top: 44px;
  border-radius: 50%;
  overflow: hidden;
}

.cg-container{
    overflow: hidden;
    background: #423F4D;
    border-radius: 5px;   
    display: flex;
    position: relative;
    width: 260px;
    height: 266px;
}

.openthisbtn{
    background: none;
	color: inherit;
	border: none;
	padding: 0;
	font: inherit;
	cursor: pointer;
	outline: inherit;
    position: absolute;
    width: 260px;
    height: 266px;
    z-index: 2;
}

.songinfo-cg{
    opacity: 0.8;
    padding-top: 9px;
    text-align: center;
    color: white;
    font-family: "spoof";
    width: 260px;
    height: 270px;
    position: absolute;
    top: 187px;
    background: #00000057;
    z-index: 2;
    transition: 0.1s linear;
}


.cardsgrid-g1{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 24px;
    left: 35px;
}

.cardsgrid-g2{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 144px;
    left: 35px;
}

.cardsgrid-g3{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 264px;
    left: 35px;
}

.cardsgrid-g4{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 384px;
    left: 35px;
}

.cardsgrid-g5{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 504px;
    left: 35px;
}

.cardsgrid-g6{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 624px;
    left: 35px;
}

.cardsgrid-g7{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 744px;
    left: 35px;
}

.cardsgrid-g8{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 864px;
    left: 35px;
}

.cardsgrid-g9{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 984px;
    left: 35px;
}

.cardsgrid-g10{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 1104px;
    left: 35px;
}

.cardsgrid-g11{
    overflow: hidden;
    grid-auto-flow: column;
    display: grid;
    grid-gap: 69px;
    width: 1253px;
    height: 272px;
    position: relative;
    top: 1224px;
    left: 35px;
}

.icg{
  position: relative;
  left: -47px;
  transition: 0.1s linear;
  z-index: 1;
}

.icg:hover{
  filter: blur(10px);
  z-index: 1;
}

.icg:hover + .songinfo-cg{
  color: black;
}

.icg1{
  transition: 0.1s linear;
  z-index: 1;
}

.icg1:hover{
  filter: blur(10px);
  z-index: 1;
}

.icg1:hover + .songinfo-cg{
  color: black;
}

.mp-main-text{
  color: white;
  opacity: 1 !important;
}
</style>