<template>
  <div>
    <router-view />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import 'animate.css';

@Component({
  name: "App",
})
export default class App extends Vue {
}
</script>
