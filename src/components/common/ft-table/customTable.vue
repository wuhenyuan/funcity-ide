<!--
 * @Author: your name
 * @Date: 2021-11-19 11:17:55
 * @LastEditTime: 2023-09-26 14:27:15
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description: 自定义表格组件
 * @FilePath: \vue3_vite_template\src\components\ft-table\customTable.vue
-->
<template>
  <div class="table-box">
    <div class="table-title YouSheBiaoTiHei fs-20" v-if="title">{{ title }}</div>
    <div class="table-list-header flex" v-if="headerShow">
      <div
        :class="`table-list table-header flex fs-18 flex-column`"
        v-for="(item, index) in state.headerList"
        :key="index"
        :style="{ width: item.w || itemWidth }"
      >
        {{ item.name }}
        <!-- <div class="table-header flex flex-left fs-16 color-primary"></div> -->
      </div>
    </div>
    <scrollLoopVue :isLoop="state.goLooping" v-if="state.list">
      <div :class="`table-list-box`" ref="TableBox">
        <div
          :class="[
            { active: listIndex === state.tableRowActive },
            `table-row flex flex-align-center`
          ]"
          v-for="(listItem, listIndex) in state.list"
          :key="listIndex"
          @click="handleClick(listIndex, listItem)"
        >
          <div
            v-for="(item, index) in state.headerList"
            :class="[
              'table-item table-list fs-16 break-word',
              textCenter ? 'table-list-center' : ''
            ]"
            :key="index"
            :style="{ width: item.w || itemWidth }"
            :data-status="item.status ? listItem[item.value] : ''"
            :data-id="listItem.id || ''"
          >
            <template v-if="item.value === 'img'">
              <img :src="listItem[item.value]" alt="" />
            </template>
            <template v-else>
              {{ listItem[item.value] }}
            </template>
          </div>
        </div>
      </div>
    </scrollLoopVue>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, defineProps, watch, defineEmits } from 'vue';
import { cloneDeep } from 'lodash';
import scrollLoopVue from '@/components/other/scrollLoop.vue';

const props = defineProps({
  img: {
    type: String,
    default: ''
  },
  data: {
    type: Array,
    default: () => []
  },
  // 标题
  title: {
    type: String,
    default: ''
  },
  header: {
    type: Array,
    default: () => []
  },
  // 是否显示表头
  headerShow: {
    type: Boolean,
    default: true
  },
  isLoop: {
    type: Boolean,
    default: () => false
  },
  turnOn: {
    type: Boolean,
    default: () => false
  },
  type: {
    type: String,
    default: () => 'progress'
  },
  interval: {
    type: Number,
    default: () => 30
  },
  isActive: {
    type: Number,
    default: null
  },
  textCenter: {
    type: Boolean,
    default: () => false
  }
});

const emits = defineEmits(['handleTableClick']);
const state = reactive({
  list: [],
  headerList: [],
  timer: null,
  rollTimes: 0,
  speed: 1000,
  goLooping: props.isLoop,
  goTurning: props.turnOn,
  itemWidth: 0,
  tableRowActive: props.isActive
});
const TableBox = ref(null);

// 列表点击
const handleClick = (index, item) => {
  state.tableRowActive = state.tableRowActive === index ? null : index;
  emits('handleTableClick', state.tableRowActive !== null ? item : null);
};
const init = () => {
  state.list = cloneDeep(props.data);
  state.headerList = cloneDeep(props.header);
  // 宽度
  state.itemWidth = `${100 / state.headerList.length}%`;
};
onMounted(() => {
  init();
});

watch(
  () => [props.turnOn, props.isLoop],
  ([newTurn, newLoop]) => {
    state.goLooping = newLoop;
    state.goTurning = newTurn;
    init();
  }
);
watch(
  () => props.data,
  (val) => {
    state.list = cloneDeep(val);
    state.rollTimes = 0;
  },
  { deep: true }
);
watch(
  () => props.isActive,
  (val) => {
    state.tableRowActive = val;
  },
  { deep: true }
);
</script>

<style lang="scss" scoped>
.custom-list {
  height: 31px;
  flex: 1;
  text-align: left;
}
.custom-title {
  white-space: nowrap;
  height: 31px;
  line-height: 31px;
  text-align: left;
}

.table-box {
  padding-top: 1px;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 83px;
    width: calc(100% - 83px);
    height: 100%;
    pointer-events: none;
  }
  & > * {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .custom-title {
    height: 31px;
  }
  .table-header {
    height: 31px;
    line-height: 31px;
    text-align: left;
    color: #7ecaff;
    .header-icon {
      img {
        width: 78px;
        height: 57px;
      }
    }
  }
  .table-list-content {
    width: 100%;
    height: calc(100% - 31px);
    overflow: auto;
    &.table-list-scrollbar {
      &::-webkit-scrollbar {
        margin-left: 12px;
        width: 4px;
        height: 0;
      }
      &::-webkit-scrollbar-thumb {
        background-color: #0078ff;
        height: 60px;
        border-radius: 0;
      }
      &::-webkit-scrollbar-track {
        background-color: rgba(0, 119, 255, 0.3);
      }
      &::-webkit-scrollbar-corner {
        background-color: rgba(2555, 255, 255, 0);
      }
    }
    .table-list-box {
      width: 100%;
      &.loop {
        transition: all ease-in 1s;
      }
    }

    .table-row {
      padding-left: 45px;
      min-height: 31px;
      line-height: 31px;
      cursor: pointer;
      .table-list {
        text-align: left;
      }
      .custom-list {
        padding: 6px 30px;
      }
      &:nth-child(even) {
        background: linear-gradient(
          45deg,
          transparent 0%,
          rgba(41, 145, 242, 0.1) 50%,
          transparent
        );
      }
    }
  }
}
.table-list-header {
  padding-left: 45px;
  height: 31px;
  line-height: 31px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 10px;
    width: 100%;
    height: 5px;
    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAzcAAAAFBAMAAACKpQ/SAAAAHlBMVEUAAAA8rf87tf0z7ew4zvU05+46vvo22PM14PA5xviwDKlZAAAACnRSTlMAgICAgICAgICAu9lllQAAAF9JREFUSMdjMDY2YBgFgxAICgqMRs5gBfDIMSYCmAYbhxqHAkFwKEEQAcIdxIKK9nKigbuLS4kLkcBz5pQpM4kA09KIBklJakqkA0FBJSFBkoDAaM4Z1GA0cgYxAEYOAFemhSxy7nmzAAAAAElFTkSuQmCC');
    background-size: contain;
    background-repeat: no-repeat;
  }
}
</style>
