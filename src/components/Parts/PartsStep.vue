<template>
  <div class="parts-step">
    <div class="step-layout">
      <div class="step-list" :style="{ transform: `translateX(-${moveTranslate}%)` }">
        <div
          :class="{ 'list-item': true, 'is-active': year.active }"
          v-for="(year, index) in dataList"
          :key="year.value"
          :style="{
            left: `${index * percentSize}%`,
            width: `${percentSize}%`
          }"
          @click="onSelect($event, year)"
        >
          <span class="list-item-text">{{ year.value }}</span>
        </div>
      </div>
    </div>
    <div class="step-control">
      <span
        :class="['control-btn ', playStatus ? 'el-icon-video-pause' : 'el-icon-video-play']"
        @click="onControl('control')"
      ></span>
      <span class="arrow-left el-icon-arrow-left" @click="onControl('prev')"></span>
      <span class="arrow-right el-icon-arrow-right" @click="onControl('next')"></span>
    </div>
  </div>
</template>
<script>
import { computed, defineComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { cloneDeep } from 'lodash';

const CurrentYear = new Date().getFullYear();
export default defineComponent({
  name: 'PartsStep',
  props: {
    recent: {
      // 近几年
      type: Number,
      required: false,
      default: () => 10
    },
    customRecent: {
      // 自定义近几年 === recent.length
      type: Array,
      default: () => []
    },
    size: {
      type: Number, // 暂时4个
      required: false,
      default: () => 4
    },
    active: {
      // 默认选中项
      type: String, // start/end
      required: false,
      default: () => 'start'
    },
    interval: {
      // 循环时间间隔
      type: Number,
      required: false,
      default: () => 5000
    },
    loop: {
      // 无限次
      type: Boolean,
      required: false,
      default: () => false
    },
    autoPlay: {
      // 自动
      type: Boolean,
      required: false,
      default: () => false
    }
  },
  emits: ['getPage', 'getPlayStatus'],
  setup(props, { emit }) {
    let stepTimer = null;
    const dataList = ref([]);
    const playStatus = ref(false); // 播放状态
    const moveTranslate = ref(0); // 移动距离
    const currentSelect = ref({}); // 当前选中
    const percentSize = computed(() => 100 / props.size);

    const setPause = () => {
      clearInterval(stepTimer);
      playStatus.value = false;
    };

    const setActive = (idx, distance) => {
      dataList.value.forEach((k, i) => {
        if (idx === i) dataList.value[i].active = true;
        else dataList.value[i].active = false;
      });
      moveTranslate.value = idx === 0 ? 0 : distance || moveTranslate.value;
      currentSelect.value = dataList.value.find((c) => c.index === idx);
      emit('getPage', { ...currentSelect.value });
    };

    const setPage = (type) => {
      const { index } = currentSelect.value;
      let cIndex = index;
      let cMove;
      switch (type) {
        case 'next':
          cIndex = index + 1;
          if (cIndex >= 0 && cIndex < props.recent) cMove = moveTranslate.value + percentSize.value;
          break;
        case 'prev':
          cIndex = index - 1;
          if (cIndex >= 0 && cIndex < props.recent) cMove = moveTranslate.value - percentSize.value;
          break;
        default:
          break;
      }
      if (cMove >= 0 && cMove < (props.recent - props.size + 1) * percentSize.value) {
        setActive(cIndex, cMove);
      } else {
        if (cIndex > props.recent - 1 || cIndex < 0) setActive(0);
        else setActive(cIndex);
        if (!playStatus.value) return;
        if (cIndex === props.recent - 1 && !props.loop) setPause();
      }
    };

    const setPlay = () => {
      if (stepTimer) clearInterval(stepTimer);
      if (playStatus.value) {
        setActive(0); // 置为默认 0
        stepTimer = setInterval(() => {
          setPage('next');
        }, props.interval);
      }
    };

    const onControl = (type) => {
      switch (type) {
        case 'prev':
          setPage('prev');
          break;
        case 'next':
          setPage('next');
          break;
        case 'control':
          playStatus.value = !playStatus.value;
          setPlay();
          break;
        default:
          break;
      }
    };

    const onSelect = (event, info) => {
      event.stopPropagation();
      if (currentSelect.value.value === info.value) return;
      currentSelect.value = cloneDeep(info);
      setActive(info.index);
      setPause();
    };

    watch(
      () => playStatus.value,
      (status) => emit('getPlayStatus', { status })
    );

    onMounted(() => {
      let yearList = [];
      const isActive = props.active === 'start' ? 0 : props.recent - 1;
      for (let i = props.recent - 1; i >= 0; i -= 1) {
        yearList.push(CurrentYear - i);
      }
      if (props.customRecent && props.customRecent.length) yearList = cloneDeep(props.customRecent);
      dataList.value = yearList.map((c, i) => {
        return {
          value: c,
          index: i,
          active: i === isActive
        };
      });
      currentSelect.value = cloneDeep(dataList.value[isActive]);
      if (isActive) moveTranslate.value = (isActive - (props.size - 1)) * percentSize.value;
      if (props.autoPlay) {
        playStatus.value = props.autoPlay;
        setPlay();
      }
    });

    onBeforeUnmount(() => {
      setPause();
    });

    return {
      dataList,
      playStatus,
      moveTranslate,
      currentSelect,
      percentSize,
      onControl,
      onSelect
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-step {
  width: 100%;
  min-width: 150px;
  max-width: 2250px;
  position: relative;
  color: #00fced;
  .step-layout {
    margin: 0 50px;
    height: 80px;
    overflow: hidden;
    position: relative;
    mask: linear-gradient(
      left,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 1) 10%,
      rgba(0, 0, 0, 1),
      rgba(0, 0, 0, 1) 90%,
      rgba(0, 0, 0, 0) 100%
    );
    -webkit-mask: -webkit-linear-gradient(
      left,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 1) 10%,
      rgba(0, 0, 0, 1),
      rgba(0, 0, 0, 1) 90%,
      rgba(0, 0, 0, 0) 100%
    );
    &::before {
      content: '';
      width: calc(75% + 80px);
      height: 2px;
      background-color: #158283;
      position: absolute;
      top: 30%;
      left: calc(12.5% - 40px);
      transform: translate(0, -50%);
    }
  }
  .step-list {
    height: 100%;
    position: relative;
    transition: transform 0.5s ease;
    .list-item {
      position: absolute;
      // width: calc(100% / 4);
      height: 100%;
      text-align: center;
      &::before {
        content: '';
        width: 5px;
        height: 5px;
        position: absolute;
        top: 30%;
        left: 50%;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background-color: #00fced;
        box-shadow: 0 0 10px rgba(0, 252, 237, 1), 0 0 10px rgba(0, 252, 237, 0.8),
          0 0 10px rgba(0, 252, 237, 0.5);
      }
      &.is-active {
        .list-item-text {
          color: #fde44c;
          text-shadow: 0 0 10px #fde44c;
        }
        &::before {
          width: 15px;
          height: 15px;
          transform: translate(-50%, -50%);
          background-color: #ffffff;
          border: 1px solid #f5c34a;
          box-shadow: 0 0 11px rgba(245, 195, 74, 1), 0 0 11px rgba(245, 195, 74, 0.8),
            0 0 11px rgba(245, 195, 74, 0.5);
        }
      }
      .list-item-text {
        display: inline-block;
        width: 80px;
        font-size: 24px;
        cursor: pointer;
        transform: translate(0%, 100%);
        text-shadow: 0 0 10px #00fced;
      }
    }
  }
  .step-control {
    width: 100%;
    position: absolute;
    top: 30%;
    left: 0;
    transform: translate(0, -50%);
    & > span {
      cursor: pointer;
      padding: 0 1px;
      position: absolute;
      top: -16px;
      font-size: 32px;
      &.arrow-left {
        left: calc(12.5% - 50px);
      }
      &.arrow-right {
        right: calc(12.5% - 50px);
      }
      &.control-btn {
        left: calc(12.5% - 80px);
      }
      &:hover {
        color: #fde44c;
        transform: scale(1.2);
      }
    }
  }
}
</style>
