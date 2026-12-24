<template>
    <div>
    <div class="form-page">
        <div class="signup-info-container">
            <div class="inputboxes-container">
                <div class="create-text">
                    Create account
                </div>
                <div class="fn-container">
                    <div class="title">
                        First name
                    </div>
                    <input v-bind:style="{ color : textColor1, background : bgColor1, border : borderColor1  }" class="inp" v-model="fname" type="text" placeholder="Your first name">
                    <div class="error-text">
                        <span v-for="error in fnameerrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="ln-container">
                    <div class="title">
                        Last name
                    </div>
                    <input v-bind:style="{ color : textColor2, background : bgColor2, border : borderColor2  }" class="inp" v-model="lname" type="text" placeholder="Your last name">
                    <div v-if="lnameerrors" class="error-text">
                        <span v-for="error in lnameerrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="dob-container">
                     <div class="title">
                        Date of birth
                    </div>
                    <input v-bind:style="{ color : textColor3, background : bgColor3, border : borderColor3  }" class="inp" v-model="birthday" type="date" placeholder="Your date of birth">
                    <div v-if="doberrors" class="error-text">
                        <span v-for="error in doberrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="gen-container">
                     <div class="title">
                        Gender
                    </div>
                    <select v-bind:style="{ color : textColor4, background : bgColor4, border : borderColor4 }" class="inp" v-model="gender" type="text" placeholder="Your gender">
                        <option disabled value="">Please select a gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="non-binary">Non-binary</option>
                    </select>
                    <div v-if="gendererrors" class="error-text">
                        <span v-for="error in gendererrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="eml-container">
                     <div class="title">
                        E-mail
                    </div>
                    <input v-bind:style="{ color : textColor5, background : bgColor5, border : borderColor5  }" class="inp" v-model="uemail" type="email" autocomplete="email" placeholder="Your Email">
                    <div v-if="emailerrors" class="error-text">
                        <span v-for="error in emailerrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="pss-container">
                     <div class="title">
                        Password
                    </div>
                    <input v-bind:style="{ color : textColor6, background : bgColor6, border : borderColor6  }" class="inp" v-model="upassword" type="password" autocomplete="new-password" placeholder="At least 8 characters and 1 number">
                    <div v-if="passerrors" class="error-text">
                        <span v-for="error in passerrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div class="pss-confirm-container">
                     <div class="title">
                        Confirm password
                    </div>
                    <input v-bind:style="{ color : textColor7, background : bgColor7, border : borderColor7  }" class="inp" v-model="cnfrmupass" type="password" autocomplete="new-password" placeholder="Your password again">
                    <div v-if="confirmpasserrors.length" class="error-text">
                        <span v-for="error in confirmpasserrors" :key="error">
                            {{ error }}
                        </span>
                    </div>
                </div>
                <div>
                    <button class="press-btn" @click="submitAction">Create account</button>
                    <div v-if="error" class="error-text" role="alert">{{ error }}</div>
                </div>
            </div>
        </div>
        <transition name="fade">
        <div v-show="showOTPbox" class="email-verification">
            <div class="otp-box">
                <div class="otp-sent-text">
                     Enter 6-digit OTP Sent to your Email-id
                </div>
                <input v-model="otpinput" type="text" inputmode="numeric" class="inp2" placeholder="Enter OTP Here">
                <div v-if="InvalidOTP" class="err-txt">Invalid OTP</div>
                <div class="otp-actions">
                <button type="button" class="otp-btn" @click="sendOTP">
                    Resend OTP
                </button>
                <button type="button" class="otp-btn" @click="verifyOTP">
                    Submit
                </button>
                </div>
                <div @click="hideOTPbox" class="close-otp-box">
                    <img src="@/assets/img/closeicon.png" height="24px" width="24px" alt="Close">
                </div>
            </div>
        </div>
        </transition>
    </div>
    </div>
</template>

<script lang="ts">
import { vxm } from "@/store";
import { api } from "@/api";
import { message } from "@/helpers";
import { Component, Vue } from "vue-property-decorator";



@Component({
  name: "App",
})
export default class SignUp extends Vue {
    private fname = ""
    private lname = ""
    private birthday = ""
    private gender = ""
    private uemail = ""
    private upassword = ""
    private fullname = ""
    private cnfrmupass= ""
    
    private fnameerrors: string[] = []
    private lnameerrors: string[] = []
    private doberrors: string[] = []
    private gendererrors: string[] = []
    private emailerrors: string[] = []
    private passerrors: string[] = []
    private confirmpasserrors: string[] = []
    private textColor1=""
    private bgColor1=""
    private borderColor1=""
    private textColor2=""
    private bgColor2=""
    private borderColor2=""
    private textColor3=""
    private bgColor3=""
    private borderColor3=""
    private textColor4=""
    private bgColor4=""
    private borderColor4=""
    private textColor5=""
    private bgColor5=""
    private borderColor5=""
    private textColor6=""
    private bgColor6=""
    private borderColor6=""
    private textColor7=""
    private bgColor7=""
    private borderColor7=""
    private otpinput=""
    private error=""
    private showOTPbox=false
    private InvalidOTP=false

    private async submitAction() {
        this.textColor1="black"
        this.bgColor1="rgb(230, 230, 230)"
        this.borderColor1="none"
        this.textColor2="black"
        this.bgColor2="rgb(230, 230, 230)"
        this.borderColor2="none"
        this.textColor3="black"
        this.bgColor3="rgb(230, 230, 230)"
        this.borderColor3="none"
        this.textColor4="black"
        this.bgColor4="rgb(230, 230, 230)"
        this.borderColor4="none"
        this.textColor5="black"
        this.bgColor5="rgb(230, 230, 230)"
        this.borderColor5="none"
        this.textColor6="black"
        this.bgColor6="rgb(230, 230, 230)"
        this.borderColor6="none"
        this.textColor7="black"
        this.bgColor7="rgb(230, 230, 230)"
        this.borderColor7="none"
        this.fnameerrors = []
        this.lnameerrors = []
        this.doberrors = []
        this.emailerrors = []
        this.gendererrors = []
        this.passerrors = []
        this.confirmpasserrors = []
        
        if (!this.fname){
            this.fnameerrors.push("Shouldn't be blank");
            this.textColor1="#f57972"
            this.bgColor1="#fbdfd3"
            this.borderColor1="2px solid #f66025"
        }
        if (!/^[a-zA-Z\s]*$/.test(this.fname)) {
            this.fnameerrors.push("Cannot have numbers")
            this.fname=""
            this.textColor1="#f57972"
            this.bgColor1="#fbdfd3"
            this.borderColor1="2px solid #f66025"
        }
        if (!this.lname){
            this.lnameerrors.push("Shouldn't be blank");
            this.textColor2="#f57972"
            this.bgColor2="#fbdfd3"
            this.borderColor2="2px solid #f66025"
        }
        if (!/^[a-zA-Z\s]*$/.test(this.lname)) {
            this.lnameerrors.push("Cannot have numbers")
            this.lname=""
            this.textColor2="#f57972"
            this.bgColor2="#fbdfd3"
            this.borderColor2="2px solid #f66025"
        }
        if (!this.birthday){
            this.doberrors.push("Shouldn't be blank");
            this.textColor3="#f57972"
            this.bgColor3="#fbdfd3"
            this.borderColor3="2px solid #f66025"
        }
        if (!this.uemail) {
            this.emailerrors.push("Shouldn't be blank");
            this.textColor5="#f57972"
            this.bgColor5="#fbdfd3"
            this.borderColor5="2px solid #f66025"
        }
        if (this.uemail && !/^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/.test(this.uemail)) {
            this.emailerrors.push("Invalid Email-id")
            this.uemail=""
            this.textColor5="#f57972"
            this.bgColor5="#fbdfd3"
            this.borderColor5="2px solid #f66025"
        }
        if (!this.gender){
            this.gendererrors.push("Shouldn't be blank");
            this.textColor4="#f57972"
            this.bgColor4="#fbdfd3"
            this.borderColor4="2px solid #f66025"
        }
        if (!this.upassword){
            this.passerrors.push("Shouldn't be blank");
            this.textColor6="#f57972"
            this.bgColor6="#fbdfd3"
            this.borderColor6="2px solid #f66025"
        }
        if (this.upassword && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(this.upassword)) {
            this.passerrors.push("Please enter at least 8 characters, with a letter and a number")
            this.upassword=""
            this.textColor6="#f57972"
            this.bgColor6="#fbdfd3"
            this.borderColor6="2px solid #f66025"
        }
        if (!this.cnfrmupass){
            this.confirmpasserrors.push("Shouldn't be blank");
            this.textColor7="#f57972"
            this.bgColor7="#fbdfd3"
            this.borderColor7="2px solid #f66025"
        }
        if (this.cnfrmupass && this.cnfrmupass != this.upassword){
            this.confirmpasserrors.push("Password does not match")
            this.cnfrmupass=""
            this.textColor7="#f57972"
            this.bgColor7="#fbdfd3"
            this.borderColor7="2px solid #f66025"
        }
        this.fullname = this.fname.trim() + " " + this.lname.trim()
        const problems = [this.fnameerrors, this.lnameerrors, this.doberrors, this.gendererrors,
            this.emailerrors, this.passerrors, this.confirmpasserrors]
        if (problems.some((list) => list.length)) return
        await this.sendOTP()
    }

    private async sendOTP() {
        this.error = ""
        this.InvalidOTP = false
        this.otpinput = ""
        try {
            const { required } = await api.sendOtp(this.uemail)
            // The server skips the email code when it has no mail account set up
            if (required) this.showOTPbox = true
            else await this.createAccount()
        } catch (e) {
            this.error = message(e)
        }
    }

    private hideOTPbox() {
        this.showOTPbox = false
    }

    private async verifyOTP() {
        this.error = ""
        try {
            const { valid } = await api.verifyOtp(this.uemail, String(this.otpinput).trim())
            this.InvalidOTP = !valid
            if (valid) await this.createAccount()
        } catch (e) {
            this.error = message(e)
        }
    }

    private async createAccount() {
        vxm.playerStore.user = await api.signup({
            fullname: this.fullname,
            email: this.uemail,
            password: this.upassword,
            birthday: this.birthday,
            gender: this.gender,
        })
        this.$router.push("/genreselect")
    }
}
</script>

<style scoped lang="scss">
.signup-info-container {
  display: flex;
  justify-content: center;
  width: min(680px, 100%);
  min-height: 100vh;
  margin: 0 auto;
  padding: 36px 24px 48px;
  background: white;
}

.inputboxes-container {
  display: flex;
  flex-direction: column;
  gap: 22px;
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

.create-text {
  padding-bottom: 6px;
  font-size: 46px;
  line-height: 1.15;
}

.press-btn {
  margin-top: 10px;
}

.error-text,
.err-txt {
  color: #c8372f;
  font-size: 14px;
  line-height: 1.5;
}

.email-verification {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(46, 42, 58, 0.5);
  backdrop-filter: blur(3px);
}

.otp-box {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: min(500px, 100%);
  padding: 48px clamp(20px, 6vw, 70px) 40px;
  border-radius: 8px;
  background: white;
}

.otp-sent-text {
  font-size: 20px;
  text-align: center;
}

.inp2 {
  width: 100%;
  height: 48px;
  padding: 0 12px;
  border: none;
  border-radius: 4px;
  outline: none;
  background: #e6e6e6;
  font-size: 20px;

  &:focus {
    box-shadow: 0 0 0 2px #1d1d1d;
  }
}

.otp-actions {
  display: flex;
  gap: 20px;
}

.otp-btn {
  flex: 1;
  height: 50px;
  border: none;
  border-radius: 4px;
  background: #1d1d1d;
  color: white;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background: #3a3a3a;
  }
}

.close-otp-box {
  position: absolute;
  top: 12px;
  right: 12px;
  height: 24px;
  cursor: pointer;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s linear;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
