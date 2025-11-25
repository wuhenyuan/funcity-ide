<!--
 * @Author: Su
 * @Date: 2024-03-06 19:35:52
 * @LastEditTime: 2024-03-13 15:30:20
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\radio.vue
-->
<template>
  <el-radio-group v-model="modelData" @change="handleChange">
    <el-radio
      v-for="(item, index) in option"
      :key="index"
      :label="item.value"
      :disabled="disabled"
      >{{ item.label }}</el-radio
    >
  </el-radio-group>
</template>

<script setup>
import { defineProps, defineEmits, ref, computed } from 'vue';

const emits = defineEmits(['update:modelValue', 'change']);
const props = defineProps({
  modelValue: { type: [Number, String] },
  list: {
    type: Array,
    default: () => []
  }
});
const modelData = ref(props.modelValue);
const option = computed(() => props.list);

const handleChange = (params) => {
  emits('change', emits('update:modelValue', params));
};
</script>
<style lang="scss" scoped>
.el-radio-group {
  display: flex;
  .el-radio {
    width: 50px;
    :deep(.el-radio__inner) {
      background: transparent !important;
      border: 1px solid var(--system-color);
      &::after {
        width: 8px;
        height: 8px;
        background-color: var(--system-color);
      }
    }
    &.is-checked {
      :deep(.el-radio__label) {
        color: var(--ft-color-white);
      }
    }
  }
}
</style>
