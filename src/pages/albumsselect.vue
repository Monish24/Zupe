<template>
    <div class="form-page">
        <div class="cont-container">
            <div class="search-box">
                <input class="searchinput" v-model="searchQuery" v-on:input="searchSoon" type="text" placeholder="Search for albums...">
                <button @click="searchAlbum" class="searchbtn" aria-label="Search"></button>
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
                
                <button v-if="resultsAlbums2.length > 2" @click="finish" class="press-btn">Finish</button>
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

<style scoped lang="scss">
.cont-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(1000px, 100%);
  height: 100vh;
  margin: 0 auto;
  padding: 32px 0 28px;
  background: white;
}

.search-box {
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

.al-slct-container {
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}

.al-slct-text {
  padding: 24px 16px 16px;
  font-size: clamp(20px, 5vw, 30px);
  text-align: center;
}

.selected-card-container {
  display: flex;
  flex: none;
  gap: 30px;
  align-items: center;
  overflow-x: auto;
  height: clamp(220px, 30vh, 260px);
  padding: 0 24px;
  border-top: 1px solid #bdbdbd;
  border-bottom: 1px solid #bdbdbd;
  background: #ebebeb;
}

.al-slct-card-container {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 24px;
  align-content: start;
  justify-items: center;
  overflow-y: auto;
  min-height: 0;
  padding: 24px;
}

.al-slct-card {
  flex: none;
  width: 160px;
  cursor: grab;
}

.img-cont {
  overflow: hidden;
  width: 160px;
  height: 160px;
  border-radius: 6px;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

.al-name {
  padding-top: 8px;
  font-size: 15px;
  line-height: 1.35;
  text-align: center;
}

.al-art-name {
  color: #6a6a6a;
  font-size: 13px;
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
