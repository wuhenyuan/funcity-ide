import { provideThree, provideThreeLayer, provideMaptalks } from '@/v3/utils/contextUtils';
import { getObjClassName } from './core/classDB';
import { Engine } from './core/engine';
import { createEngineDefaultServices } from './defaultServices';
import { TestEntity } from './features/example/example';

export function createDefaultEngine(viewer) {
  // 外部依赖
  const scene = viewer.threeLayer.getScene();
  const renderer = viewer.threeLayer.getThreeRenderer();
  const camera = viewer.threeLayer.getCamera();
  const map = viewer.map;

  const engine = new Engine();

  // 注入上下文
  provideThree(scene, { scene, renderer, camera });
  provideThreeLayer(scene, viewer.threeLayer);
  provideMaptalks(scene, map);

  // 注入服务
  const services = createEngineDefaultServices(viewer);
  services.forEach((service) => engine.registerService(getObjClassName(service), service));
  engine.addToScene(scene);

  // 测试场景
  testScene(engine);

  engine.start(true);
  return engine;
}

function testScene(engine: Engine) {
  let testEntity = new TestEntity();
  engine.world.add(testEntity);
}
