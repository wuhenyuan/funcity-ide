import { Map } from 'maptalks-gl'
import { ThreeLayer } from 'maptalks.three'
import { Camera, Object3D, Scene, WebGLRenderer } from 'three'
import { Engine } from '../core/engine'
import { SceneContext } from '../core/sceneContext'
import { Service } from '../core/service'

const getWorld = () => {
  let world = Engine.current?.world;
  if (!world) {
    throw new Error('未初始化引擎');
  }
  return world;
};

// three
export function provideThree(root: Object3D, { scene, renderer, camera }) {
  SceneContext.provide(root, 'scene', scene);
  SceneContext.provide(root, 'renderer', renderer);
  SceneContext.provide(root, 'camera', camera);
}
export function useThree() {
  const scene = SceneContext.get(getWorld(), 'scene') as Scene;
  const renderer = SceneContext.get(getWorld(), 'renderer') as WebGLRenderer;
  const camera = SceneContext.get(getWorld(), 'camera') as Camera;
  return { scene, renderer, camera };
}

// threeLayer
export function provideThreeLayer(root: Object3D, threeLayer) {
  SceneContext.provide(root, 'threeLayer', threeLayer);
}

export function useThreeLayer() {
  return SceneContext.get(getWorld(), 'threeLayer') as ThreeLayer;
}

// map
export function provideMaptalks(root, map) {
  SceneContext.provide(root, 'maptalks', map);
}

export function useMaptalks() {
  return SceneContext.get(getWorld(), 'maptalks') as Map;
}


export function useService<T extends typeof Service>(cls: T) {
  return Engine.current?.getServiceByClass(cls) as InstanceType<T>;
}
