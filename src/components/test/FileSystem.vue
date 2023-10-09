<template>
  <div class="test" ref="container">
    <div id="modal" v-show="showModal">
      <div class="wrap">
        <button class="close" @click="showModal = false">关闭</button>
        <input
          type="file"
          id="file"
          ref="inputFile"
          accept="application/json"
          @change="handleFile($event)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useGUI from '@/hooks/useGUI';
import FileManager from '@/class/FileManager';

const { gui } = useGUI();
const container = ref();
const inputFile = ref();
const showModal = ref(false);

const handleFile = (event) => {
  const file = event.target.files[0];
  if (window.FileReader && file.type === 'application/json') {
    const reader = new window.FileReader();
    reader.readAsText(file, 'UTF-8');
    // 监听文件读取结束后事件
    reader.onloadend = (e) => {
      const conetnt = e.target.result;
      console.log('conetnt', conetnt);
    };
  }
};

const initGui = () => {
  gui.value
    .add({ 初始化方式: null }, '初始化方式', { 未选择: null, 新建: 'new', 导入: 'input' })
    .onChange((val) => {
      const selected = {
        new: () => FileManager.newMap(container.value),
        input: () => {
          // 弹出 上传文件姐界面
          showModal.value = true;
          FileManager.input();
        }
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
#modal {
  position: relative;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  .wrap {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 260px;
    height: 80px;
    transform: translate(-50%, -50%);
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba($color: #fff, $alpha: 1);
    box-shadow: 2px 2px 3px 3px rgba($color: #000000, $alpha: 0.3);
    border-radius: 3px;
    .close {
      position: absolute;
      right: 2px;
      top: 2px;
      border-radius: 3px;
      cursor: pointer;
    }
    input {
      width: 180px;
    }
  }
}
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
