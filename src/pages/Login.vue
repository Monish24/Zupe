<template>
    <div class="bg">
        <div class="content-container">
            <div class="inputboxes-container">
                <div class="welcome-text">
                    Welcome.
                </div>
                <div class="eml-container">
                    <label class="title">
                        Email-id
                    </label>
                    <input class="inp" v-model="uemail" type="text" placeholder="Your email-id">
                </div>
                <div class="upass-container">
                    <label class="title">
                        Password
                    </label>
                    <input class="inp" v-model="upass" type="password" placeholder="Your password" @keyup.enter="submitAction">
                </div>
                <div class="forgot-pass" role="alert">
                    {{ error }}
                </div>
                <button @click="submitAction" class="sign-in-btn">Sign in</button>
                <div class="sgninbtn-shadow"></div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { vxm } from "@/store";
import { api } from "@/api";
import { message } from "@/helpers";

@Component
export default class Login extends Vue {
    private uemail = ""
    private upass = ""
    private error = ""

    private async submitAction() {
        this.error = ""
        try {
            vxm.playerStore.user = await api.login(this.uemail.trim(), this.upass)
        } catch (e) {
            this.error = message(e)
            return
        }
        // Go back to the page that asked for the login, but only inside Zupe
        const next = String(this.$route.query.next || "")
        this.$router.push(/^\/(?![\/\\])/.test(next) ? next : "/dashboard")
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
    background: linear-gradient(to bottom, #D6E1ED, #DEE0F1);
}
.content-container{
    background-color: white;
    width: 680px;
    height: 100vh;
    margin: 0px auto !important;
    display: flex;
    justify-content: center;
    align-content: center;
    flex-wrap: wrap;
}

.inputboxes-container{
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 380px;
    height: 493px;
}

.welcome-text{
    text-align: center;
    font-family: "spoof";
    font-size: 48px;
    width: 377px;
    height: 60px;
}

.title{
    font-size: 14px;
    font-family: "spoof";
    padding-bottom: 10px;
    padding-left: 2px;
}

.eml-container{
    width: 377px;
    height: 84px;
}

.upass-container{
    width: 377px;
    height: 84px;
}

.inp{
    padding-left: 10px;
    width: 370px;
    height: 48px;
    border-radius: 4px;
    border: none;
  border-radius: 0.27vw;
  -webkit-appearance: none;
  -ms-progress-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: rgb(230, 230, 230);
  font-family: "Segoe UI";
  font-size: 24px;
  outline: none;
  margin: auto;
  display: block;
  z-index: 1;
}

.inp::placeholder{
    opacity: 0.6;
    color: grey;
    font-size: 20px;
    font-family: "spoof";
}

.forgot-pass{
    font-family: "spoof";
    color: rgb(124, 124, 124);
    position: relative;
    top: -20px;
}

.sign-in-btn{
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
    width: 373px;
    height: 49px;
    outline: none;
    z-index: 1;
    transition: 0.1s linear;
}

.sign-in-btn:hover{
    top: 2px;
    left: 4px;
}

.sgninbtn-shadow{
    border-radius: 3px;
    border: 2px rgb(29, 29, 29) solid;
    width: 369px;
    height: 47px;
    position: relative;
    top: -76px;
    left: 4px;
}
</style>