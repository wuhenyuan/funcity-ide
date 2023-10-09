<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useGUI from '@/hooks/useGUI';
import FileManager from '@/class/FileManager';

const { gui } = useGUI();
const container = ref();

const initGui = () => {
  gui.value
    .add({ 初始化方式: null }, '初始化方式', { 未选择: null, 新建: 'new', 导入: 'input' })
    .onChange((val) => {
      const selected = {
        new: FileManager.newMap(container.value)
      };
      selected[val]();
    });
  gui.value
    .add({ 退出: null }, '退出', {
      无: null,
      关闭: 'close',
      保存: 'save',
      另存为: 'saveas',
      导出: 'output'
    })
    .onChange((val) => {
      console.log('val', val);
    });
};
// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  initGui();
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
