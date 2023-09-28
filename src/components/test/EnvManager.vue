<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';

const { gui } = useGUI();
const container = ref();

// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  if (container.value) {
    const map = useMap(container.value);
    console.log('map', map);
    console.log('gui', gui);
  }
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
