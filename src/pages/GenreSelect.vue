<template>
<div class="form-page">
    <div class="content-container">
            <div class="slct-art-container">
                <div class="slct-3-art-text">
                    Select 3 of your favorite genres
                </div>
                <div class="slct-genre-card-container">
                    <div class="sgenre-card" :style="[ selectedgenre.indexOf(genre) !== -1 ? { 'background' : '#ffeea9', 'border' : '2px #1d1d1d solid'}  : {  }]" v-for="genre in results.genres" :key="genre">  
                       <label class="sgenre-text">
                           {{ genre }}
                       </label>
                        <input class="cbgenre" :aria-label="genre" v-bind:value="genre" :disabled="selectedgenre.length > 2 && selectedgenre.indexOf(genre) === -1" v-model="selectedgenre" type="checkbox" :refs="genre">             
                    </div>
                </div>
            </div>
            <button class="press-btn" @click="next" v-if="selectedgenre.length > 2">Next</button>
        </div>
        </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { vxm } from "@/store";

@Component
export default class genreselect extends Vue{
    private next(){
        vxm.playerStore.favgenres = this.selectedgenre
        this.$router.push('/artistsselect')
    }
    private selectedgenre: string[] = []
    private results ={
    "genres": [
        "acoustic",
        "afrobeat",
        "alt-rock",
        "alternative",
        "ambient",
        "anime",
        "black-metal",
        "bluegrass",
        "blues",
        "bossanova",
        "brazil",
        "breakbeat",
        "british",
        "cantopop",
        "chicago-house",
        "children",
        "chill",
        "classical",
        "club",
        "comedy",
        "country",
        "dance",
        "dancehall",
        "death-metal",
        "deep-house",
        "detroit-techno",
        "disco",
        "disney",
        "drum-and-bass",
        "dub",
        "dubstep",
        "edm",
        "electro",
        "electronic",
        "emo",
        "folk",
        "forro",
        "french",
        "funk",
        "garage",
        "german",
        "gospel",
        "goth",
        "grindcore",
        "groove",
        "grunge",
        "guitar",
        "happy",
        "hard-rock",
        "hardcore",
        "hardstyle",
        "heavy-metal",
        "hip-hop",
        "holidays",
        "honky-tonk",
        "house",
        "idm",
        "indian",
        "indie",
        "indie-pop",
        "industrial",
        "iranian",
        "j-dance",
        "j-idol",
        "j-pop",
        "j-rock",
        "jazz",
        "k-pop",
        "kids",
        "latin",
        "latino",
        "malay",
        "mandopop",
        "metal",
        "metal-misc",
        "metalcore",
        "minimal-techno",
        "movies",
        "mpb",
        "new-age",
        "new-release",
        "opera",
        "pagode",
        "party",
        "philippines-opm",
        "piano",
        "pop",
        "pop-film",
        "post-dubstep",
        "power-pop",
        "progressive-house",
        "psych-rock",
        "punk",
        "punk-rock",
        "r-n-b",
        "rainy-day",
        "reggae",
        "reggaeton",
        "road-trip",
        "rock",
        "rock-n-roll",
        "rockabilly",
        "romance",
        "sad",
        "salsa",
        "samba",
        "sertanejo",
        "show-tunes",
        "singer-songwriter",
        "ska",
        "sleep",
        "songwriter",
        "soul",
        "soundtracks",
        "spanish",
        "study",
        "summer",
        "swedish",
        "synth-pop",
        "tango",
        "techno",
        "trance",
        "trip-hop",
        "turkish",
        "work-out",
        "world-music"
    ]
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

.slct-art-container {
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}

.slct-3-art-text {
  padding: 0 16px 20px;
  font-size: clamp(22px, 5vw, 30px);
  text-align: center;
}

.slct-genre-card-container {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(auto-fill, minmax(min(240px, 40%), 1fr));
  grid-auto-rows: 80px;
  gap: 20px clamp(12px, 3vw, 32px);
  overflow-y: auto;
  min-height: 0;
  padding: 8px 24px 20px;
}

.sgenre-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  border-radius: 4px;
  background: #e0e0e0;
  transition: background 0.1s linear;

  &:hover {
    background: #c9c9c9;
  }
}

.sgenre-text {
  font-size: 20px;
}

.cbgenre {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  appearance: none;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
}

.press-btn {
  flex: none;
  width: calc(100% - 48px);
  margin-top: 16px;
}
</style>
