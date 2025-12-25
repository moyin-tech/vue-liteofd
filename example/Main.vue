<template>
  <!-- <div class="header">
    <div>OfdViewer</div>
    <div>OfdPreview</div>
  </div> -->
  <div v-if="type == 0" class="viewer">
    <OfdViewer url="https://webfiles.moyincloud.com/temp/test.ofd"></OfdViewer>
  </div>
  <div v-else class="previewer">
    <div class="preview-inner">
      <OfdPreview url="https://webfiles.moyincloud.com/temp/test.ofd"></OfdPreview>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import OfdPreview from '../src/ofd/OfdPreview.vue';
import OfdViewer from '../src/ofd/OfdViewer.vue';

const type = ref(1)
</script>
<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  flex-direction: row;
  align-items: center;
  z-index: 1000;
  background-color: white;
}
.viewer {
  padding: 20px 20px 20px 20px;
}
.previewer {
  width: 100vw;
  height: 100vh;
  padding: 0 0 0 0;
  display: flex;
  flex-direction: column;
  .preview-inner {
    flex-grow: 1;
  }
}
</style>