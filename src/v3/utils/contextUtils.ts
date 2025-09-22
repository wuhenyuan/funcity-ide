/**
 * @deprecated 已弃用, 请在插件中按插件边界范围提供依赖
 */

// import { Map } from 'maptalks-gl';
// import { ThreeLayer } from 'maptalks.three';
// import { Camera, Object3D, Scene, WebGLRenderer } from 'three';
// import { Engine } from '../core/engine';
// import { SceneContext } from '../core/sceneContext';
// import { Service } from '../core/service';

// const getRoot = () => {
//   if (!Engine.current) {
//     throw new Error('未初始化引擎');
//   }
//   return Engine.current?.root;
// };

// /** @deprecated */
// export function provideThree(root: Object3D, { scene, renderer, camera }) {
//   SceneContext.provide(root, 'scene', scene);
//   SceneContext.provide(root, 'renderer', renderer);
//   SceneContext.provide(root, 'camera', camera);
// }

// /** @deprecated */
// export function useThree() {
//   const scene = SceneContext.get(getRoot(), 'scene') as Scene;
//   const renderer = SceneContext.get(getRoot(), 'renderer') as WebGLRenderer;
//   const camera = SceneContext.get(getRoot(), 'camera') as Camera;
//   return { scene, renderer, camera };
// }

// /** @deprecated */
// export function provideThreeLayer(root: Object3D, threeLayer) {
//   SceneContext.provide(root, 'threeLayer', threeLayer);
// }

// /** @deprecated */
// export function useThreeLayer() {
//   return SceneContext.get(getRoot(), 'threeLayer') as ThreeLayer;
// }

// /** @deprecated */
// export function provideMaptalks(root, map) {
//   SceneContext.provide(root, 'maptalks:map', map);
// }

// /** @deprecated */
// export function useMaptalks() {
//   return SceneContext.get(getRoot(), 'maptalks:map') as Map;
// }

// export function useService<T extends typeof Service>(cls: T) {
//   return Engine.current?.getServiceByClass(cls) as InstanceType<T>;
// }
