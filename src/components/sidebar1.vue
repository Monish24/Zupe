<template>
   <div class="playlist-library" :style="{transform: `translateX(${open?'-220':'0'}px)`}">
            <div class="playlist-subcontainer">
                <span class="playlists">
                    No playlists yet
                </span>
            </div>
            <div class="partition">

            </div>
            <div class="library-subcontainer">
                <div class="zuplogo">
                    <img src="@/assets/img/ZupeLogo.png" width="200" alt="Zupe music">
                </div>
                <div class="Home">
                <router-link to='/dashboard'>
                    <span class="img-home">
                        <img src="@/assets/img/Home0.png" alt="Home" title="Home">
                    </span>
                    <b>Home</b>
                </router-link>
                </div>
                <div class="Library">
                <router-link to='/userLibrary'>
                    <span class="img-library">
                        <img src="@/assets/img/library.png" alt="Library" title="Library">
                    </span>
                    <b>Library</b>
                </router-link>
                </div>
                <div class="Search">
                <router-link to='/searchboard'>
                    <span class="img-search">
                        <img src="@/assets/img/search.png" alt="Search" title="Search">
                    </span>
                <b>Search</b>
                </router-link>
                </div>
                <div class="CreatePlaylist">
                    <span class="img-cp">
                        <img src="@/assets/img/createPlaylist.png" alt="">
                    </span>
                    <b>Create Playlist</b>
                </div>

            </div>
            <div class="sidebar1">
                <router-link to='/dashboard'>
                <transition name="fade">               
                    <span v-if="showImage" class="img-homesb" key="1">
                        <img src="@/assets/img/Home0.png" alt="Home" title="Home">
                    </span>
                </transition>
                </router-link>
                <router-link to='/userLibrary'>
                <transition name="fade">
                    <span v-if="showImage" class="img-librarysb" key="2">
                        <img src="@/assets/img/library.png" alt="Library" title="Library">
                    </span>
                </transition>
                </router-link>
                <router-link to='/searchboard'>
                <transition name="fade">
                    <span v-if="showImage" key="3" class="img-searchsb" >
                        <img src="@/assets/img/search.png" alt="Search" title="Search">
                    </span>              
                </transition>
                </router-link>
                <input class="toggleOpencb" @click="toggleOpen" v-model="sidebar1cb" type="checkbox" id="cb1" aria-label="Open or close the menu">
                <span class="toggleOpen">{{ openclose || "Open" }}</span>
            </div>
        </div>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
  
})
export default class sidebar1 extends Vue {
    private open=true
    private openclose=""
    private sidebar1cb=""
    private showImage:boolean=true
    private toggleOpen(){
        this.open=!this.open
        if (this.sidebar1cb != "") {
            this.openclose="Open"
            this.showImage=true
        }
        else{
            this.openclose="Close"
            this.showImage=false
        }
    }
}
</script>

<style scoped lang="scss">
.playlist-library {
  position: fixed;
  top: 0;
  bottom: var(--bar-height);
  left: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  width: 250px;
  padding-right: var(--rail-width);
  background: var(--panel);
  color: var(--muted);
  transition: transform 600ms ease-in-out;
}

.library-subcontainer {
  order: 1;
  flex: none;
  padding: 30px 0 20px;
}

.zuplogo {
  padding: 0 10px 24px;
}

.partition {
  order: 2;
  flex: none;
  height: 1px;
  margin: 0 18px;
  background: var(--line);
}

.playlist-subcontainer {
  order: 3;
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 18px;
}

.playlists {
  font-size: 14px;
  line-height: 1.5;
}

.Home,
.Library,
.Search,
.CreatePlaylist {
  display: flex;
  align-items: center;
  height: 40px;
  padding-left: 20px;
  transition: color 0.2s;

  a {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    color: inherit;
    text-decoration: none;
  }

  b {
    font-weight: normal;
  }

  span {
    display: flex;
    width: 40px;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  &:hover,
  .router-link-active {
    color: white;
  }

  &:hover span,
  .router-link-active span {
    opacity: 1;
  }
}

.sidebar1 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
  align-items: center;
  width: var(--rail-width);
  padding-top: 23px;
  background: var(--rail);

  a {
    display: block;
    height: 24px;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  a:hover,
  a.router-link-active {
    opacity: 1;
  }
}

.toggleOpen,
.toggleOpencb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 90px;
  transform: translateY(-50%);
}

.toggleOpen {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cream);
  font-size: 18px;
  writing-mode: vertical-rl;
  pointer-events: none;
}

.toggleOpencb {
  appearance: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 238, 169, 0.12);
  }
}

.fade-leave-active,
.fade-enter-active {
  transition: opacity 0.3s ease-out;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
