import { patchMeshStandardMaterial } from '@/utils/material';
import { Engine } from './core/engine';
import { loadingTrackerPlugin, maptalksPlugin, threePlugin } from './core/plugins';
import { tagSystemPlugin } from './core/plugins/tagSystem/tagSystemPlugin';
import { GltfRes } from './core/resource/definitions';
import { resourceLoader } from './core/resource/resourceLoader';
import { TestEntity } from './features/example/example';

patchMeshStandardMaterial();

export function createDefaultEngine(viewer) {
  // 外部依赖
  const scene = viewer.threeLayer.getScene();
  const renderer = viewer.threeLayer.getThreeRenderer();
  const camera = viewer.threeLayer.getCamera();
  const map = viewer.map;
  const threeLayer = viewer.threeLayer;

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
