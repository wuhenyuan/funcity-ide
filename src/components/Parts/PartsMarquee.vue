<template>
  <div :class="['parts-marquee', direction]" ref="marqueeRef">
    <div class="content" :style="contentStyle">
      {{ content }}
    </div>
  </div>
</template>

<script setup>
import { defineProps, ref, computed, onMounted } from 'vue';
import { debounce } from 'lodash';

// 声明props
const props = defineProps({
  content: {
    type: String,
    default: () => '这是一段文字'
  },
  power: {
    type: Number,
    default: () => 0
  },
  direction: {
    type: String, // left up
    default: () => 'left'
  }
});
const marqueeRef = ref(null);
const aniDuration = ref(10);
const contentStyle = computed(() => {
  return {
    'animation-duration': `${aniDuration.value}s`
  };
});
const defaultDistance = ref(0);
const moveDistance = ref(0);

const setInit = debounce(() => {
  if (!marqueeRef.value) return;
  const marquee = marqueeRef.value;
  const content = marquee.querySelector('.content');
  const space = props.direction === 'left' ? marquee.clientWidth : marquee.clientHeight;
  const distance = props.direction === 'left' ? content.clientWidth : content.clientHeight;
  if (distance > 0 && space < distance) {
    aniDuration.value = distance / props.power;
    // marqueeRef.value.style.setProperty('--default-distance', `${space}px`);
    // marqueeRef.value.style.setProperty('--move-distance', `-${distance}px`);
    defaultDistance.value = `${space}px`;
    moveDistance.value = `-${distance}px`;
    content.classList.add(props.direction === 'left' ? 'moveX' : 'moveY');
  }
}, 100);

onMounted(() => {
  setInit();
});
</script>

<style lang="scss" scoped>
.parts-marquee {
  width: 100%;
  height: 100%;
  overflow: hidden;
  --default-distance: 0;
  --move-distance: 0;
  .content {
    letter-spacing: 1px;
    animation-duration: 10s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    transition: transform 0.25s linear;
    transform-style: preserve-3d;
    &.moveX {
      animation-name: moveX;
    }
    &.moveY {
      animation-name: moveY;
    }
  }
  &:hover .content {
    animation-play-state: paused;
  }
  &.left {
    padding: 10px 0;
    .content {
      width: fit-content;
      min-width: 100%;
      white-space: nowrap;
      text-align: center;
      transform: translate3d(v-bind('defaultDistance'), 0, 0);
    }
  }
  &.up {
    padding: 0 10px;
    .content {
      height: fit-content;
      min-height: 100%;
      white-space: normal;
      text-align: left;
      transform: translate3d(0, v-bind('defaultDistance'), 0);
    }
  }
}
@keyframes moveX {
  0% {
    transform: translate3d(v-bind('defaultDistance'), 0, 0);
  }
  95%,
  100% {
    transform: translate3d(v-bind('moveDistance'), 0, 0);
  }
}
@keyframes moveY {
  0% {
    transform: translate3d(0, v-bind('defaultDistance'), 0);
  }
  95%,
  100% {
    transform: translate3d(0, v-bind('moveDistance'), 0);
  }
}
</style>
