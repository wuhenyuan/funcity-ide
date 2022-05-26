<template>
  <div class="parts-table">
    <div class="table-head">
      <div class="list-item">
        <span
          v-for="field in listLabel"
          :key="field.value"
          :style="{
            flex: `${field.flex || 1}`
          }"
        >
          {{ field.label }}
        </span>
      </div>
    </div>
    <el-scrollbar
      :always="true"
      class="table-body vue-scroll-blue"
      ref="bodyRef"
      :style="{ pointerEvents: `${isAni ? 'none' : 'visible'}` }"
    >
      <ul
        :style="{
          animationDuration: `${currentList.length * 3}s`
        }"
      >
        <li
          class="list-item"
          v-for="item in currentList"
          :key="item.id"
          :style="{ minHeight: `calc(100% / ${size})`, height: 'fit-content' }"
        >
          <span
            v-for="current in listLabel"
            :key="current.name"
            :style="{
              flex: `${current.flex || 1}`
            }"
          >
            {{ item[current.value] }}
          </span>
        </li>
      </ul>
    </el-scrollbar>
  </div>
</template>
<script>
import { computed, defineComponent, onMounted, onUpdated, ref } from 'vue';
import { cloneDeep } from 'lodash';

export default defineComponent({
  name: 'PartsTable',
  props: {
    listLabel: {
      type: Array,
      required: false,
      default: () => [
        { label: '序号', value: 'order', flex: 1 },
        { label: '名称', value: 'name', flex: 1 },
        { label: '位置', value: 'location', flex: 1 }
      ]
    },
    listData: {
      type: Array,
      required: false,
      default: () => [
        { name: '莲花山', location: '广州市' },
        { name: '罗浮山', location: '惠州市' },
        { name: '九连山', location: '赣粤边界' },
        { name: '青云山', location: '韶关市' },
        { name: '滑石山', location: '广东省北部' },
        { name: '天露山', location: '台山市' },
        { name: '云雾山', location: '云浮市' },
        { name: '云开大山', location: '茂名市' }
      ]
    },
    size: {
      type: Number,
      required: false,
      default: () => 3
    },
    isAni: {
      type: Boolean,
      default: () => false
    }
  },
  setup(props) {
    const bodyRef = ref(null);
    const currentList = computed(() => {
      const curData = cloneDeep(props.listData);
      return props.isAni ? props.listData.concat(curData) : props.listData;
    });

    const setInit = () => {
      const bodyRefDom = bodyRef.value.$el;
      const currentHeight = bodyRefDom.querySelector('ul').offsetHeight;
      if (props.isAni && currentHeight) {
        bodyRefDom.style.setProperty('--height', `-${currentHeight}px`);
        bodyRefDom.querySelector('ul').classList.add('slideAni');
      }
    };

    onMounted(() => {
      setInit();
    });

    onUpdated(() => {
      setInit();
    });

    return {
      bodyRef,
      currentList
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-table {
  width: 100%;
  height: 100% !important;
  font-size: 20px;
  color: #ffffff;
  letter-spacing: 1px;
  overflow: hidden;
  .table-head {
    height: 50px !important;
    width: 100% !important;
    position: relative;
    &::before,
    &::after {
      content: '▶';
      color: #ffffff;
      position: absolute;
      right: 0;
      top: 50%;
      width: 50px;
      transform: translate(0, -50%) rotate(180deg) scale(0.5);
      text-shadow: 0 0 20px #00feff;
      z-index: 1;
    }
    &::before {
      transform: translate(0, -50%) rotate(0deg) scale(0.5);
      left: 2px;
    }
    .list-item {
      height: 100%;
      width: 100% !important;
      color: #25d4ff;
      background-color: rgba(0, 138, 255, 0.3);
      &::before,
      &::after {
        content: '';
        width: 5px;
        height: 100%;
        // background-color: #0080ff;
        background-color: #0160be86;
        position: absolute;
        top: 0;
        right: 0;
        transform: none;
      }
      &::before {
        left: 0;
      }
      & > span::after {
        content: '';
        width: 1.5px;
        height: 25px;
        background-color: #535152;
        position: absolute;
        top: 50%;
        right: -15px;
        transform: translate(0, -50%);
      }
    }
  }
  .table-body {
    height: calc(100% - 70px) !important;
    width: 100% !important;
    border-left: 2px solid rgba(0, 120, 255, 0.3);
    border-bottom: 2px solid rgba(0, 120, 255, 0.3);
    box-sizing: border-box;
    --height: 0;
    pointer-events: none;
    ul {
      padding: 0;
      margin: 0;
      pointer-events: visible;
    }
  }
  .list-item {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    &:nth-child(even) {
      background-color: rgba(0, 138, 255, 0.1);
    }
    & > span {
      margin: 10px 0;
      position: relative;
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    &::before {
      content: '▶';
      color: #ffffff;
      position: absolute;
      left: 0;
      top: 50%;
      width: 50px;
      transform: translate(0, -50%) scale(0.5);
      text-shadow: 0 0 20px #00feff;
      z-index: 1;
    }
  }
}
.parts-table:hover {
  .slideAni {
    animation-play-state: paused;
  }
}
.slideAni {
  animation: slideAni 10s linear infinite;
  transition: transform 0.3s linear;
  transform-style: preserve-3d;
}
@keyframes slideAni {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, var(--height), 0);
  }
}
</style>
