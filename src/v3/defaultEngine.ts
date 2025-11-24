/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 16:25:56
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-24 10:35:45
 * @FilePath: \funcity-ide\src\v3\defaultEngine.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { patchMeshStandardMaterial } from '@/utils/material';
import { Engine } from './core/engine';
import { loadingTrackerPlugin, maptalksPlugin, threePlugin } from './core/plugins';
import { tagSystemPlugin } from './core/plugins/tagSystem/tagSystemPlugin';
import { GltfRes } from './core/resource/definitions';
import { resourceLoader } from './core/resource/resourceLoader';
import { TestEntity } from './features/example/example';
import * as THREE from 'three';
patchMeshStandardMaterial();

export function createDefaultEngine(viewer) {
  // 外部依赖
  const scene = viewer.threeLayer.getScene();
  const renderer = viewer.threeLayer.getThreeRenderer();
  const camera = viewer.threeLayer.getCamera();
  const map = viewer.map;
  const threeLayer = viewer.threeLayer;
  scene.background = new THREE.Color(0xe94560)
  const engine = new Engine(scene);

  engine
    .use(maptalksPlugin({ map })) // 注入map依赖
    .use(threePlugin({ threeLayer })) // 注入three依赖
    .use(loadingTrackerPlugin()) // 加载进度模块
    .use(tagSystemPlugin()); // 标签系统

  // 测试场景
  // testScene(engine);

  return engine;
}

/**
 * 测试场景
 */
async function testScene(engine: Engine) {
  let testEntity = new TestEntity();
  engine.root.add(testEntity);

  // 加载进度
  resourceLoader.onDownloadProgress.add((progress) => {
    console.log('progress:', progress);
  });


  // let gltfRes = resourceLoader.load(
  //   'http://10.0.3.243:60034/version-test/cityScene/1407971789/020e826c-ac87-4784-b275-4e1e4d241ee7.glb',
  //   GltfRes
  // );
  // let gltf = await gltfRes.instance();
  // gltf.scene.rotateX(Math.PI / 2);
  // gltf.scene.scale.set(1, 1, 1);

  // testEntity.add(gltf.scene);
}
