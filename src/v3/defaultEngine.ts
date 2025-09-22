import { Engine } from './core/engine';
import { loadingTrackerPlugin, maptalksPlugin, threePlugin } from './core/plugins';
import { GltfRes } from './core/resource/definitions';
import { resourceLoader } from './core/resource/resourceLoader';
import { TestEntity } from './features/example/example';

export function createDefaultEngine(viewer) {
  // 外部依赖
  const scene = viewer.threeLayer.getScene();
  const renderer = viewer.threeLayer.getThreeRenderer();
  const camera = viewer.threeLayer.getCamera();
  const map = viewer.map;
  const threeLayer = viewer.threeLayer;

  const engine = new Engine(scene);

  engine
    .use(maptalksPlugin({ map })) //
    .use(threePlugin({ threeLayer }))
    .use(loadingTrackerPlugin());

  // 注入服务
  // const services = createEngineDefaultServices(viewer);
  // services.forEach((service) => engine.registerService(getObjClassName(service), service));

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

  let gltfRes = resourceLoader.load('/model/building.glb', GltfRes);
  let gltf = await gltfRes.instance();
  gltf.scene.scale.set(1000, 1000, 1000);

  testEntity.add(gltf.scene);
}
