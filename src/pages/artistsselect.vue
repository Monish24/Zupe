<template>
    <div class="form-page">
        <div class="content-container">
            <div class="search-box-art">
                <input class="searchinput" v-model="searchQuery" v-on:input="searchSoon" type="text" placeholder="Search for artists...">
                <button @click="searchart" class="searchbtn" aria-label="Search"></button>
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
            <button v-if="resultsArtists2.length > 2" @click="next" class="press-btn">Next</button>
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

<style scoped lang="scss">
.content-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(1000px, 100%);
  height: 100vh;
  margin: 0 auto;
  padding: 32px 0 28px;
  background: white;
}

.search-box-art {
  position: relative;
  flex: none;
  width: min(464px, 100% - 32px);
}

.searchinput {
  width: 100%;
  height: 44px;
  padding: 0 48px 0 24px;
  border: none;
  border-radius: 500px;
  outline: none;
  background: #757575;
  color: white;
  font-size: 16px;
  caret-color: white;

  &::placeholder {
    color: white;
  }

  &:focus {
    box-shadow: 0 0 0 2px #1d1d1d;
  }
}

.sboximg {
  position: absolute;
  top: 10px;
  right: 16px;
  pointer-events: none;
}

.searchbtn {
  position: absolute;
  top: 0;
  right: 0;
  width: 52px;
  height: 44px;
  border: none;
  background: none;
  cursor: pointer;
}

.slct-art-container {
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}

.slct-3-art-text {
  padding: 24px 16px 16px;
  font-size: clamp(20px, 5vw, 30px);
  text-align: center;
}

.selected-cards-container {
  display: flex;
  flex: none;
  gap: 30px;
  align-items: center;
  overflow-x: auto;
  height: clamp(190px, 26vh, 240px);
  padding: 0 24px;
  border-top: 1px solid #bdbdbd;
  border-bottom: 1px solid #bdbdbd;
  background: #ebebeb;
}

.slct-art-card-container {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 24px;
  align-content: start;
  justify-items: center;
  overflow-y: auto;
  min-height: 0;
  padding: 24px;
}

.sart-card {
  flex: none;
  width: 140px;
  cursor: grab;
}

.sart-img {
  overflow: hidden;
  width: 140px;
  height: 140px;
  border-radius: 50%;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

.sart-text {
  padding-top: 8px;
  font-size: 15px;
  line-height: 1.35;
  text-align: center;
}

.press-btn {
  flex: none;
  align-self: center;
  width: calc(100% - 48px);
  margin-top: 16px;
}

.zupe-message {
  margin: 0 24px 12px;
}
</style>
