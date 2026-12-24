<template>
  <div class="app-shell">
    <div class="app-pages">
      <transition name="slide" mode="out-in">
        <router-view></router-view>
      </transition>
    </div>
    <sidebar1></sidebar1>
    <songplaybar></songplaybar>
    <sidebar2></sidebar2>
  </div>
</template>

<script lang="ts">
import { Component } from 'vue-property-decorator'
import Vue from 'vue'
import sidebar1 from '@/components/sidebar1.vue'
import songplaybar from '@/components/songplaybar.vue'
import sidebar2 from '@/components/sidebar2.vue'

@Component({
  components: { sidebar1,songplaybar,sidebar2}
})
export default class contentarea extends Vue {
  // These pages scroll inside themselves. The home and login pages scroll normally.
  mounted() {
    document.body.classList.add('in-app')
  }
  beforeDestroy() {
    document.body.classList.remove('in-app')
  }
}
</script>

<style scoped lang="scss">
.app-pages {
  position: fixed;
  top: 0;
  right: var(--rail-width);
  bottom: var(--bar-height);
  left: var(--rail-width);
  overflow: hidden;
  background: var(--bg);
}

.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.12s linear;
}

.slide-enter,
.slide-leave-to {
  opacity: 0;
}
</style>
