<template>
    <div class="form-page">
        <div class="content-container">
            <div class="inputboxes-container">
                <div class="welcome-text">
                    Welcome.
                </div>
                <div class="eml-container">
                    <label class="title">
                        Email-id
                    </label>
                    <input class="inp" v-model="uemail" type="email" autocomplete="email" aria-label="Email" placeholder="Your email-id">
                </div>
                <div class="upass-container">
                    <label class="title">
                        Password
                    </label>
                    <input class="inp" v-model="upass" type="password" autocomplete="current-password" aria-label="Password" placeholder="Your password" @keyup.enter="submitAction">
                </div>
                <div class="forgot-pass" role="alert">
                    {{ error }}
                </div>
                <button @click="submitAction" class="press-btn">Sign in</button>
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

<style scoped lang="scss">
.content-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: min(680px, 100%);
  min-height: 100vh;
  margin: 0 auto;
  padding: 40px 24px;
  background: white;
}

.inputboxes-container {
  display: flex;
  flex-direction: column;
  gap: 26px;
  width: min(377px, 100%);
}

.title {
  display: block;
  padding: 0 0 8px 2px;
  font-size: 14px;
}

.inp {
  display: block;
  width: 100%;
  height: 48px;
  padding: 0 12px;
  border: none;
  border-radius: 4px;
  outline: none;
  background: #e6e6e6;
  color: black;
  font-size: 18px;
  appearance: none;

  &::placeholder {
    color: #6f6f6f;
  }

  &:focus {
    box-shadow: 0 0 0 2px #1d1d1d;
  }
}

.welcome-text {
  padding-bottom: 14px;
  font-size: 48px;
  text-align: center;
}

.forgot-pass {
  min-height: 20px;
  margin-top: -10px;
  color: #a12820;
  font-size: 14px;
}
</style>
