<!--
 * @Author: your name
 * @Date: 2021-04-22 16:58:42
 * @LastEditTime: 2021-04-22 18:10:31
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\views\home.vue
-->
<template>
  <img alt="Vue logo" src="../assets/logo.png" />
</template>

<script>
import { defineComponent, computed, toRefs } from 'vue'

export default defineComponent({
  name: 'AppPagination',
  props: {
    page: { type: Number, required: true },
    count: { type: Number, required: true }
  },
  emits: {
    'page-change': (index) => typeof index === 'number'
  },
  setup(props, { emit }) {
    const { count, page } = toRefs(props)
    const pagesCount = computed(() => Math.ceil(count.value))
    const isActive = (index) => page.value === index
    const onPageChange = (index) => emit('page-change', index)

    return {
      pagesCount,
      isActive,
      onPageChange
    }
  }
})
</script>

<style lang="scss" scoped></style>
