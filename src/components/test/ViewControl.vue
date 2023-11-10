<template>
  <div class="wrap">
    <div id="ViewControl" ref="container"></div>
    <div class="output">
      输出：<span>{{ date }}</span>
      <div>
        <p v-for="(item, index) in outputList.reverse()" :key="index">{{ item }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import ViewContorl from '../../funcity/core/ViewControl';
import useMap from '../../hooks/useMap';
import useGUI from '../../hooks/useGUI';

const { gui } = useGUI();

const container = ref();
const outputList = ref([]);
const date = ref('');
const pushInfo = (info) => {
  date.value = new Date().toGMTString();
  outputList.value.push(`result: ${info}`);
};

onMounted(() => {
  const map = useMap(container.value);
  console.log('map', map);

  const viewContorl = new ViewContorl(map);

  const f1 = gui.value.addFolder('视角控制');

  f1.add(viewContorl, 'isAutoRotate')
    .name('自动旋转')
    .onChange((val) => {
      viewContorl.autoRotate(val);
      pushInfo(viewContorl.isAutoRotate);
    });

  f1.add(viewContorl, 'isRotate')
    .name('允许旋转')
    .onChange((val) => {
      viewContorl.lockRotate(val);
      pushInfo(viewContorl.isRotate);
    });

  f1.add(viewContorl, 'maxPitch', 30, 90)
    .name('最大仰角')
    .onChange((val) => {
      viewContorl.setMaxPitch(val);
      pushInfo(viewContorl._map.options.maxPitch);
    });

  f1.add(viewContorl, 'flyTime', 1, 5, 1)
    .name('飞行时间')
    .onChange((val) => {
      viewContorl.setFlytime(val);
      pushInfo(viewContorl.flyTime);
    });

  f1.add(viewContorl, 'roamGap', 1, 10, 1)
    .name('漫游间隔')
    .onChange((val) => {
      viewContorl.setFlytime(val);
      outputList.value.push(`result: ${viewContorl.roamGap}`);
      pushInfo(viewContorl.roamGap);
    });

  f1.add(
    {
      add: () => {
        viewContorl.pushViewpoint(map.getView());
        pushInfo(JSON.stringify(viewContorl.roams));
        console.log('viewContorl.roams', viewContorl.roams);
      }
    },
    'add'
  ).name('添加视点');

  f1.add(
    {
      play: () => {
        viewContorl.roamPlay(() => {
          pushInfo('roam end');
        });
        pushInfo('roamPlay');
      }
    },
    'play'
  ).name('播放');

  f1.add(
    {
      play: () => {
        viewContorl.roamPause();
        pushInfo('roamPause');
      }
    },
    'play'
  ).name('暂停');

  f1.add(
    {
      play: () => {
        viewContorl.roamStop();
        pushInfo('roamStop');
      }
    },
    'play'
  ).name('停止');
});
</script>

<style lang="scss" scoped>
.wrap {
  width: 100%;
  height: 100%;
}
#ViewControl {
  width: 100%;
  height: 100%;
}
.output {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 356px;
  height: 140px;
  overflow-y: scroll;
  z-index: 100;
  background-color: #eee;
  text-align: left;
  scroll-behavior: smooth;
  div {
    background-color: #fff;
    width: 100%;
    height: auto;
    scroll-margin-top: auto;
  }
}
</style>
