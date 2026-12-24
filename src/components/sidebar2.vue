<template>
    <div class="messaging-container" :style="{transform: `translateX(${open2?'250':'0'}px)`}">
            <div class="sidebar2">
                <input class="toggleOpencb2" @click="toggleOpen2" v-model="sidebar2cb" type="checkbox" aria-label="Open or close the side panel">
                <span class="toggleOpen2">{{ openclose2 || "Open" }}</span>
            </div>
            <p class="panel-empty">Nothing here yet.</p>
    </div>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
})
export default class sidebar2 extends Vue {
    private open2=true
    private openclose2=""
    private sidebar2cb=""
    private toggleOpen2(){
        this.open2=!this.open2
        if (this.sidebar2cb != "") {
            this.openclose2="Open"
        }
        else{
            this.openclose2="Close"
        }
    }
}
</script>

<style scoped lang="scss">
.messaging-container {
  position: fixed;
  top: 0;
  right: 0;
  bottom: var(--bar-height);
  z-index: 3;
  width: 250px;
  background: var(--panel);
  transition: transform 600ms ease-in-out;
}

.panel-empty {
  padding: 30px 18px;
  color: var(--muted);
  font-size: 14px;
}

.sidebar2 {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(-1 * var(--rail-width));
  width: var(--rail-width);
  background: var(--rail);
}

.toggleOpen2,
.toggleOpencb2 {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 90px;
  transform: translateY(-50%);
}

.toggleOpen2 {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cream);
  font-size: 18px;
  writing-mode: vertical-rl;
  transform: translateY(-50%) rotate(180deg);
  pointer-events: none;
}

.toggleOpencb2 {
  appearance: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 238, 169, 0.12);
  }
}
</style>
