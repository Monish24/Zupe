import Vue from "vue";
import App from "@/App.vue";
import router from "@/router/index";
import { store } from "@/store";
import "@/assets/css/styles.scss";
import "@/plugins/fitty"

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
