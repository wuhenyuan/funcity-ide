<!--
 * @Author: Su
 * @Date: 2023-11-14 18:00:58
 * @LastEditTime: 2023-11-17 14:31:48
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\select.vue
-->
<template>
  <div class="ft-select">
    <el-select v-model="data" :placeholder="placeholder">
      <el-option
        v-for="item in dic"
        :key="item.value"
        :disabled="item.disabled"
        :label="item.label"
        :value="item.value"
      >
      </el-option>
    </el-select>
  </div>
</template>

<script setup>
import { computed, defineProps, defineEmits } from 'vue';

const props = defineProps({
  modelValue: { type: String },
  placeholder: { type: String, default: '请选择' },
  dic: { type: Array },
  // 是否可选
  checkbox: { type: Boolean, default: false }
});

const emits = defineEmits(['update:modelValue']);
const data = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emits('update:modelValue', value);
  }
});
</script>

<style lang="scss" scoped>
.ft-select {
  width: 100%;
}
</style>
