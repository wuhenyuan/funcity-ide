import { ThreeLayer } from 'maptalks.three';
import { Camera, Scene, WebGLRenderer } from 'three';
import { defineEnginePlugin, Engine } from '../engine';
import { SceneContext } from '../sceneContext';

export const threePlugin = defineEnginePlugin(({ threeLayer, camera, renderer, scene }) => {
  let tl = threeLayer as ThreeLayer;
  camera ??= tl.getCamera();
  scene ??= tl.getScene();
  renderer ??= tl.getThreeRenderer();

  return {
    name: 'three',
    install(engine) {
      SceneContext.provide(engine.root, 'three:threeLayer', threeLayer);

      SceneContext.provide(engine.root, 'three:scene', scene);
      SceneContext.provide(engine.root, 'three:camera', camera);
      SceneContext.provide(engine.root, 'three:renderer', renderer);
    }
  };
});

export function useThree() {
  if (!Engine.current) {
    // 检查引擎是否已启动
    throw new Error('Engine not started');
  }

  let threeLayer = SceneContext.get(Engine.current.root, 'three:threeLayer') as ThreeLayer;

  let scene = SceneContext.get(Engine.current.root, 'three:scene') as Scene;
  let camera = SceneContext.get(Engine.current.root, 'three:camera') as Camera;
  let renderer = SceneContext.get(Engine.current.root, 'three:renderer') as WebGLRenderer;
  return { camera, renderer, scene, threeLayer };
}
