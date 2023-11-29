<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import LightsGroup from '@/funcity/core/Three/LightsGroup';
import LightsControl from '@/funcity/core/Three/LightsControl';

const { gui } = useGUI();
const container = ref();

const lightsData = [
  {
    index: '4dd07431-99e4-4dd8-9393-073c52705685',
    tabsName: '灯光1',
    show: true,
    type: 'pointLight',
    intensity: 1,
    color: 'rgba(255,235,255,1)',
    skyColor: 'rgba(255,245,255,1)',
    groundColor: 'rgba(255,225,255,1)',
    distance: 3000,
    rotateY: -180,
    rotateX: -50,
    angle: 60,
    position: [0, 0, 1000],
    target: [0, 0, 0],
    isFllowCamera: false,
    isCastShadow: true,
    bias: 0.0001,
    mapSize: '2048,2048',
    radius: 100,
    focus: 1,
    isHelper: true
  }
  // {
  //   index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
  //   tabsName: '灯光2',
  //   show: true,
  //   type: 'directionalLight',
  //   intensity: 0.2,
  //   color: 'rgba(255,253,255,1)',
  //   skyColor: 'rgba(255,254,255,1)',
  //   groundColor: 'rgba(255,252,255,1)',
  //   distance: 1000,
  //   rotateY: -45,
  //   rotateX: -45,
  //   angle: 60,
  //   position: [100, 100, 100],
  //   shadowArea: 512,
  //   target: [0, 0, 0],
  //   isFllowCamera: false,
  //   isCastShadow: true,
  //   bias: 0.0001,
  //   mapSize: '2048,2048',
  //   radius: 100,
  //   focus: 1,
  //   isHelper: true
  // },
  // {
  //   index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
  //   tabsName: '灯光3',
  //   show: true,
  //   type: 'ambientLight',
  //   intensity: 0.5,
  //   color: 'rgba(255,255,235,1)',
  //   skyColor: 'rgba(255,255,255,1)',
  //   groundColor: 'rgba(255,255,255,1)',
  //   distance: 1000,
  //   rotateY: -180,
  //   rotateX: -50,
  //   angle: 60,
  //   position: [0, 0, 0],
  //   target: [0, 0, 0],
  //   isFllowCamera: false,
  //   isCastShadow: true,
  //   bias: 0.0001,
  //   mapSize: '2048,2048',
  //   focus: 1,
  //   radius: 100,
  //   isHelper: true
  // }
];

// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  if (container.value) {
    const { maptalks, THREE } = window;

    const map = useMap(container.value);
    window.map = map;
    const group = map.getLayer('group');
    group.getLayer('three').remove();
    const { sceneConfig } = map.getLayer('group').options;
    sceneConfig.postProcess.enable = false;
    group.setOptions({ sceneConfig });
    const threeLayer = new maptalks.ThreeLayer('three1', {
      forceRenderOnZooming: true,
      forceRenderOnRotating: true,
      forceRenderOnMoving: true
    });
    threeLayer.prepareToDraw = () => {
      const scene = threeLayer.getScene();
      const renderer = threeLayer.getThreeRenderer();
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const center = map.getCenter();
      const pos = threeLayer.coordinateToVector3(center, 0);
      const axes = new THREE.AxesHelper(100);
      axes.position.set(pos.x, pos.y, pos.z);
      scene.add(axes);

      const geometry = new THREE.BoxGeometry(10, 10, 10);
      const material = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
      const cube = new THREE.Mesh(geometry, material);
      cube.castShadow = true;
      cube.receiveShadow = false;
      cube.position.set(pos.x, pos.y, pos.z + 10);
      scene.add(cube);
      window.cube = cube;
      const planeGeometry = new THREE.PlaneGeometry(100, 100);
      const planeMmaterial = new THREE.MeshPhongMaterial({
        color: 0xeeeeee,
        side: THREE.DoubleSide
      });
      const plane = new THREE.Mesh(planeGeometry, planeMmaterial);
      plane.receiveShadow = true;
      plane.position.set(pos.x, pos.y, pos.z);
      scene.add(plane);
      const lightsGroup = new LightsGroup(lightsData);
      // lightsGroup.position.set(pos.x, pos.y, pos.z);
      lightsGroup.children.forEach((item) => {
        if (item.name === 'spotLightTarget') {
          item.position.set(pos.x, pos.y, pos.z);
          // eslint-disable-next-line no-param-reassign
        } else {
          item.position.set(pos.x + 100, pos.y - 100, pos.z + 100);
        }
        if (item instanceof THREE.Light) {
          // eslint-disable-next-line no-param-reassign
          item.target = cube;
        }
      });
      scene.add(lightsGroup);
      const lightsControl = new LightsControl(lightsGroup, threeLayer);
      window.lightsControl = lightsControl;
      lightsControl.registEventRendering(map, () => {
        console.log('rendering');
      });
      console.log('lightsGroup', lightsGroup);

      console.log('lightsControl', lightsControl);
    };
    threeLayer.addTo(group);
    window.threeLayer = threeLayer;

    (function animation() {
      threeLayer.redraw();
      requestAnimationFrame(animation);
    })();

    const f1 = gui.value.addFolder('场景特效');
    f1.open();

    f1.add({ followCamera: false }, 'followCamera').onChange((val) => {
      const targetLight = window.lightsControl.findSingleByName('灯光1');
      // eslint-disable-next-line no-unused-expressions
      val
        ? window.lightsControl.followCamera(targetLight.uuid)
        : (window.lightsControl.followList = []);
    });
  }
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
