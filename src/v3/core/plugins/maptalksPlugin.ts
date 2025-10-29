import * as maptalks from 'maptalks-gl';
import * as three from 'three';
import { GroupGLLayer } from 'maptalks-gl';
import { ThreeLayer } from 'maptalks.three';
import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';
import { defineService } from '../service';
import { Signal } from '../signal';
import { LayerHandleService } from '@/v3/common/service/layerHandleService';
import { deferred } from '@/v3/utils';

export const maptalksPlugin = defineEnginePlugin(({ dom, config }) => {
  const { viewpoint, defaultView, layers } = config;
  const map = new maptalks.Map(dom, {
    ...defaultView,
    devicePixelRatio: window.devicePixelRatio,
    // lights: {
    //   ...lights
    // },
    maxExtent: new maptalks.Extent(
      viewpoint.minExtent[0],
      viewpoint.minExtent[1],
      viewpoint.maxExtend[0],
      viewpoint.maxExtend[1]
    ),
    minZoom: viewpoint.zoom[0],
    maxZoom: viewpoint.zoom[1],
    maxPitch: viewpoint.maxPitch,
    dragRotate: viewpoint.isRotate,
    touchRotate: viewpoint.isRotate,
    seamlessZoom: true,
    panAnimation: false,
    attribution: {
      content: 'ftcity'
    }
  });
  const threeLayer = new ThreeLayer('threeLayer', {
    forceRenderOnMoving: false,
    forceRenderOnRotating: false,
    animation: true,
    // geometryEvents: false,
    // hitDetect: false,
    fps: 1,
    zIndex: 1000
  });

  const groupLayer = new GroupGLLayer('group', [threeLayer], {
    // sceneConfig: sceneConfigClone,
    onlyWebGL1: false
  });
  groupLayer.addTo(map);
  const onReadySignal = new Signal();

  const onReadyDefer = deferred();
  threeLayer.prepareToDraw = () => {
    onReadyDefer.resolve();
  };

  return {
    name: 'maptalksPlugin',
    onReadySignal,
    async install(engine) {
      await onReadyDefer.promise;
      let camera = threeLayer.getCamera();
      let renderer = threeLayer.getThreeRenderer();
      console.log(camera, renderer);

      const scene = threeLayer.getScene();
      SceneContext.provide(engine.root, 'three:scene', scene);
      SceneContext.provide(engine.root, 'three:camera', camera);
      SceneContext.provide(engine.root, 'three:renderer', renderer);
      engine.setRoot(scene);
      SceneContext.provide(engine.root, 'maptalks:map', map);
      SceneContext.provide(engine.root, 'three:threeLayer', threeLayer);
      SceneContext.provide(engine.root, 'three:groupLayer', groupLayer);
      engine.registerService('layerhandler', new LayerHandleService(layers));
    }
  };
});

export function useMaptalks(entity?) {
  return SceneContext.get(useEngine(entity).root, 'maptalks:map') as maptalks.Map;
}

export function useThreeLayer(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:threeLayer') as ThreeLayer;
}

export function useGroupLayer(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:groupLayer') as GroupGLLayer;
}
export function useScene(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:scene') as three.Scene;
}
export function useCamera(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:camera') as three.Camera;
}
export function useRenderer(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:renderer') as three.WebGLRenderer;
}
