<template>
    <div class="bg">
        <div class="bgbluruser"></div>
        <div class="user-upper-container">
            <div class="userphotoprofile">
                <img src="@/assets/img/placeholder.png" height="250px" width="250px" alt="PP">
            </div>
            <div class="userinfo-profile">
                <span class="name-profile">{{ fullname }}<br></span>
                <span class="descr-profile">We don't know much about {{ fullname }} yet, <br>but we're sure they're awesome!</span>
            </div>
            <button class="edt-button" @click="logout">Log out</button>
        </div>
        <div class="user-lower-container">
            <div class="top3songs">
                <div class="title-profile">
                    Top Songs
                </div>
                <div class="topsongs-cont">
                    <div class="topsongs-card">
                        <img class="topsongs-img" src="@/assets/img/placeholder.png" height="100px" width="100px" alt="">
                    <div class="topsongs-txt">
                        Song name <br>
                        <span class="subt">Artist name</span>
                    </div>
                    </div>   
                </div>
            </div>
            <div class="recently-played">
                <div class="title-profile">
                    Recently played
                </div>
                <div class="recentalbums">
                    <div class="albumscards">
                        <div class="recent-cards">
                        <img class="topsongs-img" src="@/assets/img/placeholder.png" height="240px" width="240px" alt="">
                        <div class="rp-text">
                            Album name <br>
                            <span class="subt">Artist Name</span> 
                        </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="top3artists">
                <div class="title-profile">
                    Top Artists
                </div>
                <div class="topart-card-container">
                    <div class="topart-card">
                        <img class="artimg" src="@/assets/img/placeholder.png" height="150px" width="150px" alt="">
                        <div class="topart-txt">
                            Artist name
                        </div>
                    </div>
                </div>
            </div>
            <div class="recently-played">
                <div class="title-profile">
                    Top Albums
                </div>
                <div class="recentalbums">
                    <div class="albumscards">
                        <div class="recent-cards">
                        <img class="topsongs-img" src="@/assets/img/placeholder.png" height="240px" width="240px" alt="">
                        <div class="rp-text">
                            Album name <br>
                            <span class="subt">Artist Name</span> 
                        </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- <div class="top3albums">
                <div class="title-profile">
                    Top Albums
                </div>
            </div> -->
            <div class="recently-played">
                <div class="title-profile">
                    Your Playlists
                </div>
                <div class="recentalbums">
                    <div class="albumscards">
                        <div class="recent-cards">
                        <img class="topsongs-img" src="@/assets/img/placeholder.png" height="240px" width="240px" alt="">
                        <div class="rp-text">
                            Album name <br>
                            <span class="subt">Artist Name</span> 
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

@Component
export default class userprofile extends Vue{
    private get fullname(){
        return vxm.playerStore.user?.fullname || ""
    }
    private async logout(){
        await vxm.playerStore.logout()
        this.$router.push('/home')
    }
}
</script>

<style scoped lang="scss">
.bg {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.bgbluruser {
  position: absolute;
  top: -20px;
  right: -20px;
  left: -20px;
  height: 370px;
  background: var(--cream);
  filter: blur(10px);
}

.user-upper-container {
  position: relative;
  display: flex;
  flex: none;
  gap: clamp(16px, 2.1vw, 40px);
  align-items: center;
  height: 350px;
  padding: 0 clamp(16px, 2.6vw, 50px);
}

.userphotoprofile {
  flex: none;
  overflow: hidden;
  width: clamp(90px, 13vw, 250px);
  aspect-ratio: 1;
  border-radius: 50%;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
}

.userinfo-profile {
  flex: 1;
  min-width: 0;
  color: var(--bg);
  line-height: 1.35;
}

.name-profile {
  font-size: clamp(26px, 2.6vw, 50px);
}

.noof-playlists {
  font-size: clamp(16px, 1.3vw, 25px);
}

.descr-profile {
  display: block;
  padding-top: 16px;
  font-size: 16px;
}

.edt-button {
  align-self: flex-end;
  width: 150px;
  height: 50px;
  margin-bottom: 40px;
  border: none;
  border-radius: 4px;
  background: var(--bg);
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: background 0.1s linear;

  &:hover {
    background: var(--card);
  }
}

.user-lower-container {
  position: relative;
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding: 0 clamp(14px, 1.4vw, 26px) calc(24px + var(--video-space));
  background: var(--bg);
}

.title-profile {
  padding: 24px 0 12px;
  border-bottom: 1px solid var(--line);
  font-size: 20px;
}

.topsongs-cont,
.recentalbums,
.topart-card-container {
  display: flex;
  gap: 40px;
  overflow-x: auto;
  padding: 20px 14px;
}

.topsongs-card {
  display: flex;
  flex: none;
  gap: 28px;
  align-items: center;
  width: min(422px, 100%);
  padding: 15px;
  border-radius: 4px;
  background: var(--card);
}

.topsongs-img {
  display: block;
  border-radius: 4px;
}

.topsongs-txt,
.rp-text {
  font-size: 14px;
  line-height: 1.5;
}

.rp-text {
  padding-top: 8px;
}

.subt {
  color: var(--muted);
  font-size: 12px;
}

.recent-cards {
  width: 240px;
}

.topart-card {
  width: 150px;
  text-align: center;
}

.artimg {
  border-radius: 50%;
}

.topart-txt {
  padding-top: 8px;
  font-size: 13px;
}

@media (max-width: 700px) {
  .user-upper-container {
    flex-wrap: wrap;
    align-content: center;
    height: 270px;
  }

  .userinfo-profile {
    flex: 1 1 calc(100% - 120px);

    br {
      display: none;
    }
  }

  .name-profile,
  .noof-playlists {
    display: block;
  }

  .bgbluruser {
    height: 290px;
  }

  .edt-button {
    height: 40px;
    margin: 0;
  }

  .descr-profile {
    font-size: 14px;
  }
}
</style>
