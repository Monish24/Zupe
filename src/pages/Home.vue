<template>
  <div class="landing">
    <header class="topbar">
      <div class="title-zupe">Zupe</div>
      <nav class="titles">
        <router-link to="/overview">Overview</router-link>
        <router-link to="/aboutus">About Us</router-link>
        <router-link to="/login">Login</router-link>
        <router-link class="title-signup" to="/signup">Sign Up</router-link>
      </nav>
    </header>

    <section class="hero">
      <div>
        <h1 class="tagline">Listen to Music &amp;<br> Meet New People</h1>
        <p class="sub-tagline">
          Play from millions of songs and curated playlists while interacting with other users, and make your own personalised profile to be displayed to everyone else
        </p>
        <router-link class="start-using" to="/signup">
          Start using Zupe
          <span class="arrowwavy"><img src="../assets/fullrightarrow.png" alt=""></span>
        </router-link>
      </div>
      <img class="imageheaderzupe" src="../assets/introzupe.png" alt="">
    </section>

    <section class="user-inter">
      <h2>User Interaction<br> is our Main Goal</h2>
      <p class="text3">
        “Our lives are shaped by our interactions with others. Whether we have a long conversation with a friend or simply place an order at a restaurant, every interaction makes a difference.”<br> - Donald O. Clifton
      </p>
      <div class="working">See how it works</div>
    </section>

    <section class="messaging">
      <img class="msgin-img" src="../assets/guide-image.7b9952b.png" alt="">
      <h2>Directly Message<br> Other Users</h2>
      <div>
        <p class="subtext-msgin">
          Message other users in a private chat, comment on songs, discover new people through your activities on the site and keep updating your own profile to keep it fresh
        </p>
        <div class="working">See how it works</div>
      </div>
    </section>

    <section class="goals-container">
      <img class="goals-img" src="../assets/goalsimg.png" alt="">
      <div>
        <h2 class="text-goals">Our Goals are Beyond<br> your Understanding...</h2>
        <p class="subtext-goals">
          Only if you've been living under a rock, because interacting with people is what life is all about!
        </p>
        <div class="subcontainer-goals">
          <div>
            <h3>Comfortable Listening</h3>
            <p>Create an environment where the user can comfortably listen to their favorite songs or playlists and navigate easily through the website</p>
          </div>
          <div>
            <h3>Discover Music</h3>
            <p>People should also be able to find new music based on their previous listens, without much effort</p>
          </div>
          <div>
            <h3>User Interaction</h3>
            <p>Zupe wants users to interact with other users and know what each other's music taste is</p>
          </div>
          <div>
            <h3>Account Personalization</h3>
            <p>Users should be able to get songs recommended to them based on their previous listens and selected preferences</p>
          </div>
        </div>
        <div class="working">See how it works</div>
      </div>
    </section>

    <section class="features">
      <div class="feature-card">
        <img src="../assets/chart.64d6751.png" alt="">
        <h3>Keep Track</h3>
        <p>Of how many times you have listened to a particular song, artist, genre, album every month.</p>
      </div>
      <div class="feature-card">
        <img src="../assets/chart2.43417b8.png" alt="">
        <h3>Display Top</h3>
        <p>3 favourite songs of yours on your profile. If not set, it would be your 3 most listened songs. Any feature including this can be hidden or displayed.</p>
      </div>
      <div class="feature-card">
        <img src="../assets/puzzle.eaafbc5.png" alt="">
        <h3>Make Custom Playlists</h3>
        <p>And share them with everyone on the platform. You can also listen to playlists from other users of the website</p>
      </div>
    </section>

    <section class="enteremail-box">
      <div>
        <h2>Want updates via E-mail?<br> Enter your E-mail ID below.</h2>
        <form class="txtbox-entermail">
          <input type="email" name="recup-user-email" aria-label="E-mail" placeholder="Enter your E-mail ID here.">
          <button>Submit</button>
        </form>
      </div>
      <img class="img-entermail-box" src="../assets/new_cta.c414983.png" alt="">
    </section>

    <footer class="infobox">
      <div class="footer-inner">
        <div class="zupe-bottom">Zupe<br><br><br>2021 ©</div>
        <div>Home<br><br> Overview<br><br> About Us</div>
        <div>Twitter<br><br> Facebook<br><br> Instagram<br><br> LinkedIn</div>
        <div>Careers<br><br> Terms of Use<br><br> Privacy Policy</div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component
export default class Home extends Vue {}
</script>

<style scoped lang="scss">
.landing {
  overflow: hidden;
  background: linear-gradient(to bottom, #d6e1ed, #dee0f1);
  color: #191716;
}

.topbar,
section,
.footer-inner {
  width: min(1300px, 100% - 48px);
  margin: 0 auto;
}

h1,
h2,
h3 {
  font-weight: normal;
}

h1,
h2 {
  font-size: clamp(32px, 4vw, 60px);
  line-height: 1.12;
}

p {
  line-height: 1.4;
}

.topbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  align-items: center;
  justify-content: space-between;
  padding: 24px 0;
}

.title-zupe {
  font-size: 26px;
}

.titles {
  display: flex;
  flex-wrap: wrap;
  gap: 12px clamp(14px, 2.2vw, 36px);
  align-items: center;
  font-size: 18px;

  a {
    color: #191716;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .title-signup {
    padding: 13px 34px;
    border-radius: 5px;
    background: #29c78c;
  }
}

.txtbox-entermail button {
  padding: 13px 24px;
  border: none;
  border-radius: 5px;
  background: #f2f2f2;
  color: #c92c52;
  font-size: 18px;
  cursor: pointer;

  &:hover {
    background: white;
  }
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
  gap: 40px;
  align-items: center;
  padding: 24px 0 90px;
}

.sub-tagline {
  max-width: 547px;
  padding: 24px 0 36px;
  color: #5c6068;
  font-size: clamp(17px, 1.6vw, 22px);
}

.start-using {
  position: relative;
  display: flex;
  align-items: center;
  width: min(347px, 86%);
  height: 60px;
  padding-left: 20px;
  border-radius: 5px;
  background: white;
  color: #5c6068;
  font-size: 22px;
  text-decoration: none;
  box-shadow: 8px 5px 0 -1px #d8e1ed, 8px 5px 0 0 white;
  transition: transform 0.2s ease-in, box-shadow 0.2s ease-in;

  &:hover {
    transform: translate(5px, 3px);
    box-shadow: 1px 1px 0 -1px #d8e1ed, 1px 1px 0 0 white;
  }
}

// The arrow picture has wide empty edges, so show only its middle.
.arrowwavy {
  position: absolute;
  right: -62px;
  overflow: hidden;
  width: 116px;
  height: 30px;

  img {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 300px;
    transform: translate(-50%, -50%);
  }
}

.imageheaderzupe {
  justify-self: end;
  width: 100%;
  max-width: 587px;
}

.user-inter {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px 0 90px min(47vw, 610px);
}

.text3 {
  max-width: 530px;
  padding: 18px 0;
  color: #5c6068;
  font-size: clamp(17px, 1.6vw, 22px);
}

.working {
  font-size: 20px;
}

.messaging {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 24px;
  align-items: start;
  margin-top: 170px;
  padding: 250px clamp(20px, 5.5vw, 72px) 56px;
  border: 4px solid white;
  border-radius: 3px;

  h2 {
    color: #5a6dbd;
    font-size: clamp(28px, 3.2vw, 48px);
  }
}

.msgin-img {
  position: absolute;
  top: -180px;
  left: 50%;
  width: min(945px, 78%);
  background: #dbe0f0;
  transform: translateX(-50%);
}

.subtext-msgin {
  padding-bottom: 14px;
  font-size: 17px;
}

.goals-container {
  position: relative;
  margin-top: 190px;
  padding: 56px clamp(20px, 6vw, 80px) 48px min(36vw, 480px);
  border-radius: 6px;
  background: linear-gradient(to bottom, #b6e9df, #bfdeea);
}

.goals-img {
  position: absolute;
  bottom: 76px;
  left: 7%;
  width: 25%;
  max-width: 328px;
}

.subtext-goals {
  padding: 22px 0 28px;
  color: #4f545c;
  font-size: clamp(17px, 1.6vw, 22px);
}

.subcontainer-goals {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 32px;
  margin-bottom: 36px;
  padding: 24px;
  border-radius: 5px;
  background: white;
  box-shadow: 7px 5px 0 -1px #bbe3e4, 7px 5px 0 0 white;

  h3 {
    padding-bottom: 6px;
    font-size: 20px;
  }

  p {
    color: #5c6068;
    font-size: 14px;
  }
}

.features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(20px, 5vw, 64px);
  padding: 190px 0 220px;
}

.feature-card {
  padding: 0 24px 28px;
  border: 2px solid white;
  border-radius: 5px;
  background: #dce0f0;
  box-shadow: 8px 6px 0 -2px #dde0f0, 8px 6px 0 0 #aea7a5;

  img {
    display: block;
    height: 180px;
    margin: -54px auto 24px;
  }

  h3 {
    padding-bottom: 10px;
    font-size: 24px;
  }

  p {
    color: #5c6068;
    font-size: 16px;
  }
}

.enteremail-box {
  position: relative;
  z-index: 1;
  padding: 56px min(38vw, 510px) 80px clamp(20px, 4vw, 52px);
  border-radius: 5px;
  background: linear-gradient(to right, #76dbc2, #6ac0cf);

  h2 {
    padding-bottom: 32px;
    font-size: clamp(26px, 3vw, 44px);
    line-height: 1.3;
  }
}

.img-entermail-box {
  position: absolute;
  right: 0;
  bottom: 24px;
  width: 38%;
  max-width: 520px;
}

.txtbox-entermail {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  input {
    flex: 1 1 260px;
    min-width: 0;
    height: 60px;
    padding: 0 20px;
    border: 2px solid transparent;
    border-radius: 5px;
    outline: none;
    background: #2c7d6d;
    color: white;
    font-size: 18px;

    &::placeholder {
      color: #e3f3ef;
    }

    &:focus {
      border-color: white;
    }
  }

  button {
    height: 60px;
    padding: 0 36px;
    font-size: 22px;
  }
}

.infobox {
  margin-top: -56px;
  padding: 150px 0 64px;
  background: #f68093;
}

.footer-inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 32px;
  font-size: 17px;
  line-height: 20px;
}

@media (max-width: 800px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    padding-bottom: 60px;
  }

  .imageheaderzupe {
    justify-self: center;
    max-width: 380px;
  }

  .user-inter {
    padding: 0 0 40px;
  }

  .messaging {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 90px;
    padding: 26vw 20px 32px;
  }

  .msgin-img {
    top: -14vw;
    width: 86%;
  }

  .goals-container {
    margin-top: 80px;
    padding: 24px 20px 32px;
  }

  .goals-container br,
  .enteremail-box br {
    display: none;
  }

  .goals-img {
    position: static;
    display: block;
    width: 130px;
    margin: -60px auto 20px;
  }

  .subcontainer-goals {
    grid-template-columns: minmax(0, 1fr);
  }

  .features {
    grid-template-columns: minmax(0, 1fr);
    gap: 90px;
    padding: 130px 0 110px;
  }

  .enteremail-box {
    padding: 32px 20px 40px;
  }

  .img-entermail-box {
    display: none;
  }

  .footer-inner {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
