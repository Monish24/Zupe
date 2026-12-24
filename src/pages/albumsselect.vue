<template>
    <div class="bg">
        <div class="cont-container">
            <div class="search-box">
                <input class="searchinput" v-model="searchQuery" v-on:input="searchSoon" type="text" placeholder="Search for albums...">
                <button @click="searchAlbum" class="searchbtn"></button>
                <img class="sboximg" src="@/assets/img/search.png" height="" alt="">
            </div>
            
            <div class="al-slct-container">
                <div class="al-slct-text">
                    Drag and drop 3 of your favorite albums
                    <div v-if="error" class="zupe-message" role="alert">{{ error }}</div>
                </div>
                <draggable class="selected-card-container" :list="resultsAlbums2" group="album">
                 <div class="al-slct-card" v-for="res in resultsAlbums2" :key="res.id">
                        <div class="img-cont">
                        <img :src="cover(res)" width="200px" height="200px" alt="">
                        </div>
                        <div class="al-name">
                            {{ res.name }}
                            <div class="al-art-name">
                                {{ res.artists[0] && res.artists[0].name }}
                            </div>
                        </div>
                    </div>
                </draggable>
                    <draggable :move="checkdrag" class="al-slct-card-container" :list="resultsAlbums" group="album">
                    <div class="al-slct-card" v-for="res in resultsAlbums" :key="res.id">
                        <div class="img-cont">
                        <img :src="cover(res)" width="200px" height="200px" alt="">
                        </div>
                        <div class="al-name">
                            {{ res.name }}
                            <div class="al-art-name">
                                {{ res.artists[0] && res.artists[0].name }}
                            </div>
                        </div>
                    </div>
                    </draggable>
                
                <button v-if="resultsAlbums2.length > 2" @click="finish" class="next-btn">Finish</button>
                <div v-if="resultsAlbums2.length > 2" class="nbtn-shadow"></div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import draggable from 'vuedraggable'
import { vxm } from "@/store";
import { api } from "@/api";
import { cover, message } from "@/helpers";
import type { Album } from "@/types";

@Component({
  components: { draggable }
})
export default class albumsselect extends Vue{
    private resultsAlbums: Album[] = []
    private resultsAlbums2: Album[] = []
    private searchQuery = ""
    private error = ""
    private searchCount = 0
    private timer = 0
    private cover = cover

    created(){
        // After a page reload the earlier picks are gone, so start again
        if (vxm.playerStore.favgenres.length < 3 || vxm.playerStore.favartists.length < 3) {
            this.$router.replace('/genreselect')
        }
    }
    private checkdrag(){
        return this.resultsAlbums2.length < 3
    }
    private async finish(){
        this.error = ""
        try {
            await api.savePreferences({
                genres: vxm.playerStore.favgenres.slice(0, 3),
                artists: vxm.playerStore.favartists.slice(0, 3),
                albums: this.resultsAlbums2.slice(0, 3).map((album) => album.id),
            })
            this.$router.push('/dashboard')
        } catch (e) {
            this.error = message(e)
        }
    }
    // Wait for a pause in the typing before searching
    private searchSoon(){
        clearTimeout(this.timer)
        this.timer = window.setTimeout(this.searchAlbum, 350)
    }
    private async searchAlbum(){
        const count = ++this.searchCount
        if (!this.searchQuery.trim()) return
        this.error = ""
        try {
            const found = await api.searchAlbums(this.searchQuery)
            // Ignore the answer if a newer search has started
            if (count !== this.searchCount) return
            const picked = this.resultsAlbums2.map((album) => album.id)
            this.resultsAlbums = found.filter((album) => !picked.includes(album.id))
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
.bg{
    height: 1210px;
    width: 100%;
    background: linear-gradient(to bottom, #D6E1ED, #DEE0F1);
}



.cont-container{
    background-color: white;
    width: 1000px;
    height: 1208px;
    position: relative;
    left: 430px;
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

.al-slct-container{
    
    width: 998px;
    height: 814px;
    position: relative;
    top: 103px;
}

.al-slct-text{
    margin-bottom: 10px !important;
    font-size: 30px;
    font-family: "spoof";
    color: black;
    text-align: center;
}

.selected-card-container{
    border-top: 1px solid grey;
    border-bottom: 1px solid grey;
    background-color: rgb(224, 224, 224);
    padding-top: 24px;
    padding-left: 24px;
    gap: 30px;
    display: flex;
    flex-direction: row;
    width: 979px;
    height: 260px;
}

.al-slct-card-container{
    overflow-y: scroll;
    overflow-x: hidden !important;
    display: grid;
    grid-template-columns: repeat(4, 248px);
    grid-template-rows: repeat(3,265px);
    padding-left: 24px;
    padding-top: 24px;
    width: 970px;
    height: 502px;
}

.al-slct-card{
    width: 200px;
    height: 250px;
}

.img-cont{
    border-radius: 4px;
    overflow: hidden;
    width: 200px;
    height: 200px;
}

.al-name{
    padding-left: 3px;
    font-size: 16px;
    color: black;
}

.al-art-name{
    font-size: 12px;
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
    top: 48px;
    left: 300px;
    width: 373px;
    height: 49px;
    outline: none;
    z-index: 1;
    transition: 0.1s linear;
}

.next-btn:hover{
    top: 51px;
    left: 303px;
}

.nbtn-shadow{
    border-radius: 3px;
    position: relative;
    top: 1.8px;
    left: 305px;
    border: 2px rgb(29, 29, 29) solid;
    width: 368px;
    height: 47px;
    z-index: 0;
}
</style>