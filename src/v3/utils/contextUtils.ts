import { Map } from 'maptalks-gl'
import { ThreeLayer } from 'maptalks.three'
import { Camera, Object3D, Scene, WebGLRenderer } from 'three'
import { SceneContext } from '../core/sceneContext'

// three
export function provideThree(root: Object3D, { scene, renderer, camera }) {
  SceneContext.provide(root, 'scene', scene);
  SceneContext.provide(root, 'renderer', renderer);
  SceneContext.provide(root, 'camera', camera);
}
export function useThree(entity: Object3D) {
  const scene = SceneContext.get(entity, 'scene') as Scene;
  const renderer = SceneContext.get(entity, 'renderer') as WebGLRenderer;
  const camera = SceneContext.get(entity, 'camera') as Camera;
  return { scene, renderer, camera };
}

// threeLayer
export function provideThreeLayer(root: Object3D, threeLayer) {
  SceneContext.provide(root, 'threeLayer', threeLayer);
}

export function useThreeLayer(entity) {
  return SceneContext.get(entity.getEngine().world, 'threeLayer') as ThreeLayer;
}

// map

export function provideMaptalks(root, map) {
  SceneContext.provide(root, 'maptalks', map);
}

export function useMaptalks(entity) {
  return SceneContext.get(entity.getEngine().world, 'maptalks') as Map;
}
