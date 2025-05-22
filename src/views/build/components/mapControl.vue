<template>
  <div class="map-control flex flex-center" :style="mapControlStyle">
    <div
      :class="[`control-list`, { isActive: item.isActive }]"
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
import {
  reactive,
  defineProps,
  watch,
  ref,
  computed,
  onMounted,
  nextTick,
  onBeforeUnmount
} from 'vue';
import { useStore } from 'vuex';
import screenfull from 'screenfull';

const isWatchZoom = ref(false);
const store = useStore();
const props = defineProps({
  targetMap: undefined,
  bearing: { type: Number, default: 0 },
  isShowRight: { type: Boolean, default: false }
});
const bearing = computed(() => {
  return `rotate(${(props.bearing / 90) * 1.570796326794897}rad)`;
});
const state = reactive({
  list: [
    { id: 1, name: '指北针', icon: 'iconfont-zhibei', disabled: false },
    { id: 2, name: '放大', icon: 'iconfont-addIcon', disabled: false },
    { id: 3, name: '缩小', icon: 'iconfont-subtract', disabled: false },
    { id: 4, name: '默认视角', icon: 'iconfont-shuaxin', disabled: false },
    { id: 6, name: '全屏', info: 'screen', icon: `iconfont-full-screen`, disabled: false },
    { id: 7, name: '测量距离', isActive: false, icon: `iconfont-celiang`, disabled: false },
    { id: 8, name: '测量面积', isActive: false, icon: `iconfont-celiangmianji`, disabled: false }
  ],
  bearing,
  isFullscreen: false
});
const mapControlStyle = computed(() => {
  return {
    right:
      state.isFullscreen || window.location.pathname.includes('/cityView/') || !props.isShowRight
        ? '20px'
        : '350px'
  };
});
const ErrorInfo = 'funcity is not found;';

const bearingChange = (val) => {
  const { fteEditor } = window;
  if (!fteEditor) return new Error(ErrorInfo);
  fteEditor.communication('animateBearing', { bearing: val });
  // const { map } = funcity;
  // map.animateTo({ bearing: val });
  return true;
};
const toggleFullScreen = () => {
  if (screenfull.isEnabled) {
    screenfull.toggle();
    state.isFullscreen = !screenfull.isFullscreen;
    const fullScreenItem = state.list.find((item) => item.info === 'screen');
    fullScreenItem.name = state.isFullscreen ? '退出全屏' : '全屏';
    fullScreenItem.icon = state.isFullscreen ? 'iconfont-tuichuquanping' : 'iconfont-full-screen';
    store.commit('updateActiveField', {
      fields: ['isFullScreen'],
      values: [
        {
          status: state.isFullscreen,
          time: Date.now()
        }
      ]
    });
  }
};
const zoom = (val) => {
  const { fteEditor } = window;
  if (!fteEditor) return new Error(ErrorInfo);
  window.fteEditor.communication('setMapZoom', { zoom: val });

  // const { map } = funcity;
  // map.setZoom(map.getZoom() + val);
  return true;
};
const defaultScene = () => {
  const { fteEditor } = window;
  if (!fteEditor) return new Error(ErrorInfo);
  window.fteEditor.communication('animateDefaultScene', {});
  // const { map, defaultView } = funcity;
  // if (map && defaultView) {
  //   map.animateTo(funcity.defaultView, {
  //     duration: 1000
  //   });
  // }
  return true;
};
const handleClick = (e) => {
  if (typeof e.isActive !== 'undefined') {
    e.isActive = !e.isActive;
  }

  switch (e.name) {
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
    case '退出全屏':
      toggleFullScreen();
      break;
    case '测量距离':
      if (e.isActive) {
        window.fteEditor.communication('startDistanceTool', () => {});
      }
      break;
    case '测量面积':
      if (e.isActive) {
        window.fteEditor.communication('startAreaTool', () => {});
      }
      break;
    default:
      break;
  }
};

watch(
  () => props.targetMap,
  (n) => {
    if (n && !isWatchZoom.value) {
      isWatchZoom.value = true;
    }
  },
  { immediate: true }
);
const handlerKeyDown = (event) => {
  // 进入全屏 当前为F11并且未处于全屏状态
  if (event.keyCode === 122 && !state.isFullscreen) {
    // eslint-disable-next-line no-param-reassign
    event.returnValue = false;
    toggleFullScreen();
  }
};
const handlerFullScreen = () => {
  // 取消全屏 当前为F11且处于全屏状态
  if (!document.fullscreenElement) {
    state.isFullscreen = false;
    const index = state.list.findIndex((item) => item.info === 'screen');
    state.list[index].name = '全屏';
    state.list[index].icon = `iconfont-full-screen`;
    store.commit('updateActiveField', {
      fields: ['isFullScreen'],
      values: [{ status: state.isFullscreen, time: new Date().getTime() }]
    });
  }
  document.removeEventListener('fullscreenchange', handlerFullScreen);
};
// 监听双击事件
const doubleClick = () => {
  const isActive = state.list.reduce((acc, item) => {
    if (item.isActive) {
      acc.push(item);
    }
    return acc;
  }, []);
  if (!isActive.length) return;
  const index = state.list.findIndex((item) => item.id === isActive[0].id);
  handleClick(state.list[index]);
};
onMounted(() => {
  nextTick(() => {
    document.addEventListener('keydown', handlerKeyDown, true);
    document.addEventListener('fullscreenchange', () => {
      handlerFullScreen();
    });
    document.addEventListener('dblclick', doubleClick);
  });
});
onBeforeUnmount(() => {
  document.removeEventListener('keydown', handlerKeyDown, true);
  document.removeEventListener('fullscreenchange', handlerFullScreen);
  document.removeEventListener('dblclick', doubleClick);
});
</script>

<style lang="scss" scoped>
.map-control {
  position: fixed;
  pointer-events: auto;
  top: 80px;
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
  transition: all 0.8s ease-in-out;

  .list-item {
    cursor: pointer;
    color: #b4b7c1;

    &:hover {
      opacity: 0.6;
      transition: all 0.5s ease;
    }
  }

  .control-list {
    width: 30px;
    &.isActive .iconfont {
      color: var(--system-color);
    }
  }

  .control-list[title='指北针'] {
    transform: v-bind(bearing);
  }
}
</style>
