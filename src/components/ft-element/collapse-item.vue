<!--
 * @Author: Su
 * @Date: 2023-11-14 15:20:40
 * @LastEditTime: 2024-01-18 17:42:47
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\collapse.vue
-->
<template>
  <div v-if="!switchShow" class="ft-collapse-item collapseBox flex">
    <i
      v-if="disabledField"
      :class="`iconBox ${isDisabled ? state.disabledIcon[0] : state.disabledIcon[1]}`"
      @click.stop="onDisabled"
    ></i>
    <div v-if="type === 'dataSeries' && state.isSeriesTabs" class="iconBox">
      <i class="iconfont-shanchu1 add_delete" title="删除" @click.stop="handleItem('delete')"></i>
      <i
        class="iconfont-xianshi_tianjia add_delete"
        title="添加"
        @click.stop="handleItem('add')"
      ></i>
      <i
        v-if="playShow"
        class="iconfont-bofang add_delete"
        title="演示"
        @click.stop="handleItem('play')"
      ></i>
    </div>
    <el-collapse v-model="state.activeNames" @change="handleChange">
      <el-collapse-item
        ref="collapseItem"
        :title="title"
        :disabled="isDisabled"
        :name="state.itemName"
      >
        <slot></slot>
      </el-collapse-item>
    </el-collapse>
  </div>
  <div v-else class="ft-collapse-item collapseBox">
    <i
      v-if="isDisabled"
      :class="`iconBox ${state.curDisabled ? state.disabledIcon[0] : state.disabledIcon[1]}`"
      @click.stop="handleClick"
    ></i>
    <div v-if="type === 'dataSeries' && state.isSeriesTabs" class="iconBox">
      <i class="iconfont-shanchu1 add_delete" title="删除" @click.stop="handleItem('delete')"></i>
      <i
        class="iconfont-xianshi_tianjia add_delete"
        title="添加"
        @click.stop="handleItem('add')"
      ></i>
      <i
        v-if="playShow"
        class="iconfont-bofang add_delete"
        title="演示"
        @click.stop="handleItem('play')"
      ></i>
    </div>
    <el-collapse v-model="state.activeNames" @change="handleChange">
      <el-collapse-item
        ref="collapseItem"
        :title="title"
        :disabled="state.curDisabled"
        :name="state.itemName"
      >
        <slot></slot>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { defineProps, reactive, defineEmits, onMounted, watch } from 'vue';

const props = defineProps({
  optionName: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: ''
  },
  disabledField: {
    type: String,
    default: ''
  },
  disabledIndex: {
    type: Number,
    default: -1
  },
  isDisabled: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: true
  },
  switchShow: {
    type: Boolean,
    default: false
  },
  isSeriesTabs: {
    type: Boolean,
    default: false
  },
  name: {
    type: String,
    default: ''
  },
  playShow: {
    type: Boolean,
    default: false
  }
});

const state = reactive({
  activeNames: ['', 'dataSeries'],
  interval: null,
  isCollapse: false,
  disabledIcon: ['iconfont-biyanjing', 'iconfont-yanjing'],
  itemName: '',
  curDisabled: false,
  isOpen: true,
  isSeriesTabs: props.isSeriesTabs
});

const emits = defineEmits(['update', 'handleSeries', 'handleVisible']);

const handleChange = (name) => {
  state.isOpen = !state.isOpen;
  state.isSeriesTabs = name.indexOf('dataSeries') !== -1;
};
const handleItem = (val) => {
  emits('handleSeries', val);
};
const handleClick = () => {
  state.curDisabled = !state.curDisabled;
  // emits('handleVisible', state.curDisabled);
  emits('handleVisible', emits('update:disabled', !state.curDisabled));
  state.activeNames = state.curDisabled ? [] : ['', 'dataSeries'];
};
const onDisabled = () => {
  emits('handleVisible', emits('update:disabled', !state.curDisabled));
};
watch(
  () => props.disabled,
  () => {
    state.curDisabled = !props.disabled;
    state.activeNames = !props.disabled ? [] : ['', 'dataSeries'];
  }
);
onMounted(() => {
  state.curDisabled = !props.disabled;
  state.activeNames = !props.disabled ? [] : ['', 'dataSeries'];
});
</script>
<style lang="scss" scoped>
:deep(.el-collapse) {
  width: 100%;
}
.collapseBox {
  position: relative;
  i {
    position: absolute;
    right: 15px;
    top: 14px;
    color: #b4b7c1;
    cursor: pointer;
    &:nth-child(2) {
      right: 35px;
    }
    &:nth-child(3) {
      right: 56px;
    }
  }
  .el-icon-remove-outline,
  .el-icon-remove {
    color: var(--ft-color-white);
  }
  .add_delete {
    font-size: 14px;
    color: var(--ft-color-white);
  }
}
.iconBox {
  height: 40px;
  position: absolute;
  right: 0;
  z-index: 1;
}
</style>
