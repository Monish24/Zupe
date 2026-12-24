<template>
    <div class="wrapp">
        <div class="content-container">
            <div class="search-box-art">
                <input class="searchinput" v-model="searchQuery" v-on:input="searchSoon" type="text" placeholder="Search for artists...">
                <button @click="searchart" class="searchbtn"></button>
                <img class="sboximg" src="@/assets/img/search.png" alt="">
            </div>
            <div class="slct-art-container">
                <div class="slct-3-art-text">
                    Drag and drop 3 of your favorite artists
                    <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
                </div>
                
                
                    <draggable class="selected-cards-container" :list="resultsArtists2" group="artist">
                        <div class="sart-card" v-for="res in resultsArtists2" :key="res.id">
                        <div class="sart-img">
                            <img :src="cover(res)" width="150px" height="150px" alt="">
                        </div>   
                       <div class="sart-text">
                           {{ res.name }}
                        </div>
                                       
                    </div>
                    </draggable>
                
                
                
                    <draggable :move="checkdrag" class="slct-art-card-container" :list="resultsArtists" group="artist">
                    <div class="sart-card" v-for="res in resultsArtists" :key="res.id" draggable="false">
                        <div class="sart-img">
                            <img :src="cover(res)" width="150px" height="150px" alt="" draggable="false">
                        </div>   
                       <div class="sart-text">
                           {{ res.name }}
                        </div>               
                    </div>
                    </draggable>
                
            </div>
            <button v-if="resultsArtists2.length > 2" @click="next" class="next-btn">Next</button>
            <div v-if="resultsArtists2.length > 2" class="nbtn-shadow"></div>
        </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import draggable from 'vuedraggable'
import { vxm } from "@/store";
import { api } from "@/api";
import { cover, message } from "@/helpers";
import type { Artist } from "@/types";

@Component({
    components: { draggable }
})
export default class artistsselect extends Vue{
    private resultsArtists: Artist[] = []
    private resultsArtists2: Artist[] = []
    private searchQuery = ""
    private error = ""
    private searchCount = 0
    private timer = 0
    private cover = cover

    private checkdrag(){
        return this.resultsArtists2.length < 3
    }
    private next(){
        vxm.playerStore.favartists = this.resultsArtists2.map((artist) => artist.id)
        this.$router.push('/albumsselect')
    }
    // Wait for a pause in the typing before searching
    private searchSoon(){
        clearTimeout(this.timer)
        this.timer = window.setTimeout(this.searchart, 350)
    }
    private async searchart(){
        const count = ++this.searchCount
        if (!this.searchQuery.trim()) return
        this.error = ""
        try {
            const found = await api.searchArtists(this.searchQuery)
            // Ignore the answer if a newer search has started
            if (count !== this.searchCount) return
            const picked = this.resultsArtists2.map((artist) => artist.id)
            this.resultsArtists = found.filter((artist) => !picked.includes(artist.id))
        } catch (e) {
            this.error = message(e)
        }
    }
}
</script>

<style scoped>
@font-face {
  font-family: "spoof";
  src: url("../assets/Spoof-Regular.ttf");
  font-weight: 200;
}

.wrapp{
    background: linear-gradient(to bottom, #D6E1ED, #DEE0F1);
}

.content-container{
    overflow: hidden;
    margin: 0px auto !important;
    background: white;
    width: 1000px;
    height: 969px;
}

.slct-art-container{
    width: 998px;
    height: 860px;
    position: relative;
    top: 103px;
}

.slct-3-art-text{
    margin-bottom: 10px !important;
    overflow-x: hidden;
    font-family: "spoof";
    font-size: 30px;
    color: black;
    text-align: center;
}

.slct-art-card-container{
    overflow-y: scroll;
    overflow-x: hidden !important;
    display: grid;
    grid-template-columns: repeat(5, 194px);
    grid-template-rows: repeat(3,235px);
    position: relative;
    width: 970px;
    height: 450px;
    padding-top: 24px;
    padding-left: 24px;
}

.selected-cards-container{
    border-top: 1px grey solid;
    border-bottom: 1px grey solid;
    background-color: rgb(235, 235, 235);
    display: flex;
    gap: 30px;
    padding-top: 24px;
    padding-left: 24px;
    width: 994px;
    height: 300px;
}

.sart-card{
    width: 150px;
    height: 200px;
}

.cbgenre{
    position: relative;
    top: -190px;
    width: 150px;
    height: 200px;
}

.sart-img{
    width: 150px;
    height: 150px;
    overflow: hidden;
    border-radius: 50%;
}

.sart-text{
    text-align: center;
    font-family: "spoof";
    color: black;
}

.searchinput{
    font-size: 16px;
    font-family: "spoof";
    color: white;
    background-color: rgb(180, 180, 180);
    width: 464px;
    height: 40px;
    border-radius: 500px;
    border: none;
    padding-left: 26px;
    z-index: 0;
    caret-color: white;
    position: relative;
    top: 50px;
    left: 260px;
}

.searchinput::placeholder{
    color: white;
    font-family: "spoof";
    font-size: 16px;
}

input:focus{
    outline: none;
}

input:focus::placeholder {
  color: transparent;
}

.searchbtn{
    width: 30px;
    height: 30px;
    position: relative;
    top: 59px;
    left: 218px;
    background: inherit;
	color: inherit;
	border: none;
	padding: 0;
	font: inherit;
	cursor: pointer;
	outline: none;
    z-index: 2;
}

.sboximg{
    position: relative;
    top: 57px;
    left: 190px;
    z-index: 1;
}

::-webkit-scrollbar{
    width: 5px;
}
::-webkit-scrollbar-track{
    background: transparent;
}
::-webkit-scrollbar-thumb{
    background: #ffeea9;
    border-radius: 100vw;
}

.next-btn{
    padding-bottom: 5px;
    color: white;
    border-radius: 4px;
    border: none;
  -webkit-appearance: none;
  -ms-progress-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: rgb(29, 29, 29);
  font-family: "Segoe UI";
  font-size: 24px;
  outline: none;
  margin: auto;
  display: block;
    font-size: 24px;
    position: relative;
    top: -15px;
    left: 300px;
    width: 373px;
    height: 49px;
    outline: none;
    z-index: 1;
    transition: 0.1s linear;
}

.next-btn:hover{
    top: -12px;
    left: 303px;
}

.nbtn-shadow{
    border-radius: 3px;
    position: relative;
    top: -61.20px;
    left: 305px;
    border: 2px rgb(29, 29, 29) solid;
    width: 368px;
    height: 47px;
    z-index: 0;
}
</style>