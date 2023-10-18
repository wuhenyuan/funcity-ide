<template>
  <section>
    <div class="test" ref="container"></div>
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
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useGUI from '@/hooks/useGUI';
import FileManager from '@/funcity/core/FileManager';
import App from '@/funcity/core/App';

const { gui } = useGUI();
const container = ref();
const inputFile = ref();
const showModal = ref(false);

// 处理文件
const handleFile = (event) => {
  const file = event.target.files[0];
  if (window.FileReader && file.type === 'application/json') {
    const reader = new window.FileReader();
    reader.readAsText(file, 'UTF-8');
    // 监听文件读取结束后事件
    reader.onloadend = (e) => {
      const conetnt = e.target.result;
      FileManager.input(container.value, conetnt);
      // 控制模态框 与导入逻辑无关
      showModal.value = false;
    };
  }
};

const initGui = () => {
  const option = {
    初始化方式: null,
    退出: null
  };
  gui.value
    .add(option, '初始化方式', { 未选择: null, 新建: 'new', 导入: 'input' })
    .onFinishChange((val) => {
      FileManager.remove();
      const selected = {
        new: () => {
          showModal.value = false;
          const app = new App(container.value);
          console.log('app', app);
        },
        input: () => {
          showModal.value = true;
        }
      };
      if (selected[val]) selected[val]();
    });
  gui.value
    .add(option, '退出', {
      无: null,
      关闭: 'close',
      保存: 'save',
      另存为: 'saveas',
      导出: 'output'
    })
    .onChange((val) => {
      const exitMethod = {
        save: () => {
          FileManager.save();
        }
      };
      if (exitMethod[val]) exitMethod[val]();
    });
};
// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  initGui();
});
</script>

<style lang="scss" scoped>
section {
  position: relative;
  width: 100%;
  height: 100%;
  .test {
    position: relative;
    width: 100%;
    height: 100%;
  }
  #modal {
    position: absolute;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(10px);
    z-index: 0;
    top: 0;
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
}
</style>
