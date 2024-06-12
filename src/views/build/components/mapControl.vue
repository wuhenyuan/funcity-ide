<template>
  <div class="map-control flex flex-center">
    <div
      class="control-list"
      v-for="(item, index) in state.list"
      :key="item.id"
      :title="item.name"
      @click="handleClick(item, index)"
      :style="{ display: item.disabled ? 'none' : 'inline-block' }"
    >
      <i :class="`list-item iconfont ${item.icon}`" v-if="item.icon"></i>
      <span class="list-item" v-if="item.label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { reactive, defineProps, watch, ref, onMounted, onUnmounted, computed } from 'vue';
import { useStore } from 'vuex';

const isWatchZoom = ref(false);
const store = useStore();
const props = defineProps({
  targetMap: undefined,
  bearing: { type: Number, default: 0 }
});
const bearing = computed(() => {
  return `rotate(${(props.bearing / 90) * 1.570796326794897}rad)`;
});
const state = reactive({
  list: [
    { id: 1, name: '指北针', icon: 'iconfont-zhibei', isGroup: false, disabled: false },
    { id: 2, name: '放大', icon: 'iconfont-addIcon', isGroup: true, disabled: false },
    { id: 3, name: '缩小', icon: 'iconfont-subtract', isGroup: true, disabled: false },
    { id: 4, name: '默认视角', icon: 'iconfont-shuaxin', isGroup: false, disabled: false },
    { id: 5, name: '层级', icon: '', label: 16, isGroup: false, disabled: false },
    { id: 6, name: '全屏', icon: 'iconfont-full-screen', isGroup: false, disabled: false },
    { id: 7, name: '退出全屏', icon: `iconfont-tuichuquanping`, isGroup: false, disabled: true }
  ],
  bearing
});

const ErrorInfo = 'funcity is not found;';

const bearingChange = (val) => {
  const { funcity } = window;
  if (!funcity) return new Error(ErrorInfo);
  const { map } = funcity;
  map.animateTo({ bearing: val });
  return true;
};

const zoom = (val) => {
  const { funcity } = window;
  if (!funcity) return new Error(ErrorInfo);
  const { map } = funcity;
  map.setZoom(map.getZoom() + val);
  return true;
};
// 进入全屏
// function enterFullScreen() {
//   const { document } = window;
//   const element = document.documentElement;
//   if (element.requestFullscreen) {
//     element.requestFullscreen();
//   } else if (element.mozRequestFullScreen) {
//     // Firefox
//     element.mozRequestFullScreen();
//   } else if (element.webkitRequestFullscreen) {
//     // Chrome, Safari and Opera
//     element.webkitRequestFullscreen();
//   } else if (element.msRequestFullscreen) {
//     // IE/Edge
//     element.msRequestFullscreen();
//   }
// }

// 退出全屏
// function exitFullScreen() {
//   const { document } = window;
//   console.log('%c [ document ]-65', 'font-size:13px; background:#fc7ace; color:#ffbeff;', document);
//   if (document.exitFullscreen) {
//     document.exitFullscreen();
//   } else if (document.mozCancelFullScreen) {
//     // Firefox
//     document.mozCancelFullScreen();
//   } else if (document.webkitExitFullscreen) {
//     // Chrome, Safari and Opera
//     document.webkitExitFullscreen();
//   } else if (document.msExitFullscreen) {
//     // IE/Edge
//     document.msExitFullscreen();
//   }
// }
const defaultScene = () => {
  const { funcity } = window;
  if (!funcity) return new Error(ErrorInfo);
  const { map, defaultView } = funcity;
  if (map && defaultView) {
    map.animateTo(funcity.defaultView, {
      duration: 1000
    });
  }
  return true;
};
const handleClick = (params, index) => {
  switch (params.name) {
    case '指北针':
      bearingChange(0);
      break;
    case '放大':
      zoom(1);
      break;
    case '缩小':
      zoom(-1);
      break;
    case '默认视角':
      defaultScene();
      break;
    case '全屏':
      state.list[index].disabled = true;
      state.list[index + 1].disabled = false;
      store.commit('updateActiveField', {
        fields: ['isFullScreen'],
        values: [{ status: true, time: new Date().getTime() }]
      });
      // if (params.id)enterFullScreen();
      break;
    case '退出全屏':
      state.list[index].disabled = true;
      state.list[index - 1].disabled = false;
      store.commit('updateActiveField', {
        fields: ['isFullScreen'],
        values: [{ status: false, time: new Date().getTime() }]
      });
      // if (params.id)exitFullScreen();
      break;
    default:
      break;
  }
};

watch(
  () => props.targetMap,
  (n) => {
    if (n && !isWatchZoom.value) {
      const map = n;
      map.on('zooming', () => {
        state.list.forEach((item, index) => {
          if (item.name === '层级') state.list[index].label = Number(map.getZoom().toFixed(1));
        });
      });
      isWatchZoom.value = true;
    }
  },
  { immediate: true }
);
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && state.list[4].disabled) {
      state.list.forEach((item, index) => {
        if (item.name === '退出全屏') handleClick(item, index);
      });
    }
  });
});
onUnmounted(() => {
  window.removeEventListener('keydown', () => {});
});
</script>

<style lang="scss" scoped>
.map-control {
  position: fixed;
  pointer-events: auto;
  top: 70px;
  right: 350px;
  width: -webkit-fit-content;
  width: -moz-fit-content;
  width: fit-content;
  height: 24px;
  border: 1px solid #383b47;
  box-shadow: 0 2px 3px rgb(0 0 0 / 65%);
  -webkit-box-shadow: 0 2px 3px rgb(0 0 0 / 65%);
  background-color: #232630;
  // padding-left: 12px;
  padding: 0 12px;
  transition: all 0.5s ease;

  .list-item {
    cursor: pointer;
    color: #b4b7c1;

    &:hover {
      color: #06ffff;
    }
  }

  .control-list {
    width: 30px;
  }

  .control-list[title='指北针'] {
    transform: v-bind(bearing);
  }
}
</style>
