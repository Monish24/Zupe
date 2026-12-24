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
                        Albums & Singles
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

<style scoped>
@font-face {
  font-family: "spoof";
  src: url("../../assets/Spoof-Regular.ttf");
  font-weight: 200;
}

.background-container{
    overflow-x:hidden !important;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    font-family: "spoof";
    position: relative;
    left: 30px;
    width: 1860px;
    height: 890px;
    background-color: #292534   ;
}

.art-img-albums{
    overflow-y: scroll;
    overflow-x:hidden !important;
    width: 879px;
    height: 879px;
    background-size: 879px 879px;
    background-repeat: no-repeat;
    padding-top: 464px;
}

.artist-name-shadow{
    padding-top: 24px;
    padding-left: 24px;
    font-size: 60px;
    color: white;
    width: 870px;
    height: 100px;
}

.singles-eps{
    padding-left: 40px;
    padding-right: 20px;
    width: 879px;
    margin-bottom:10px !important;
}

.singles-eps-txt{
    border-radius: 50px;
    margin-top: 20px !important;
    /* background: #292534; */
    padding-top: 4px;
    flex-direction: row;
    padding-left: 10px;
    font-size: 20px;
    color: white;
    height: 35px;
    margin-bottom:20px !important;
}

.cards-container{
    overflow: hidden;
    display: grid;
    grid-auto-flow: row;
    grid-template-columns: auto auto auto;
    grid-column-gap: 24px;
    grid-row-gap: 40px;
}

.outer-cont{
    border-radius: 4px;
    background: #575461;
    padding-top: 10px;
    padding-left: 10px;
    width: 200px;
    height: 230px;
}

.artistalbum-card{
    width: 178px;
    height: 204px;
}

.artistalbumname{
    font-size: 13px;
    margin-top: 3px !important;
    font-family: "spoof";
    color: white;
}

.artistsalbums-ad{
    padding-bottom: 10px;
    background: #292534;
    display: flex;
    flex-direction: column;
}

.artistalbumimg{
    overflow: hidden;
    border-radius: 4px;
    width: 178px;
    height: 178px;
}

.artistalbumimg:hover{
    filter: blur(2px);
}

.top-results-artist-container{
    border-right: 1px solid rgba(128, 128, 128, 0.164);
    width: 530px;
    height: 890px;
    background: #292534;
}

.tra-title{
    border-bottom: 1px solid rgba(204, 204, 204, 0.226);
    font-size: 25px;
    color: white;
    text-align: center;
    display: table-cell;
    vertical-align: middle;
    position: relative;
    left: 45px;
    width: 400px;
    height: 60px;
}

.art-tracks-card-cont{
    display: flex;
    flex-direction: column;
    width: 500px;
}

.tracks-artist-card{
    color: white;
    width: 600px;
    height: 46px;;
}

.tracks-artist-card:hover{
    color: #ffeea9 !important;
    background: rgba(255, 255, 255, 0.205);
}

.indexno0{
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  font-size: 14px;
  width: 46px;
  height: 46px;
}
.trackname-container0{
  display: table-cell;
  vertical-align: middle;
  text-align: left;
  width: 375px;
  height: 46px;
}

.track-duration0{
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 60px;
  height: 46px;
}

.track-options0{
  color: #ffeea9;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 46px;
  height: 46px;
}

.sim-art-cont{
    overflow-y: scroll;
    overflow-x: hidden !important;
    background: #292534;
    height: 890px;
    width: 450px;
}

.tra-title2{
    border-bottom: 1px solid rgba(204, 204, 204, 0.226);
    font-size: 25px;
    color: white;
    text-align: center;
    display: table-cell;
    vertical-align: middle;
    position: relative;
    left: 45px;
    width: 360px;
    height: 60px;
}

.sim-art-card-cont{
    margin-top: 20px !important;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 360px;
    position: relative;
    left: 45px;
}

.sim-art-card{
    width: 360px;
    height: 400px;
}

.sim-art-img-cont{
    border-radius: 50%;
    overflow: hidden;
}

.sim-art-name{
    color: white;
    font-size: 18px;
    text-align: center;
}

.img:hover{
    filter: blur(7px);
}

.img{
    transition: 0.1s linear;
}
</style>