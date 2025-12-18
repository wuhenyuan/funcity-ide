import * as maptalks from 'maptalks-gl';
import * as three from 'three';
import { ThreeLayer } from 'maptalks.three';
import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';
import { Signal } from '../signal';
import { deferred } from '../../utils/index';
import type { Map as MaptalksMap } from 'maptalks';
import { GroupGLLayer } from 'maptalks-gl';
export const maptalksPlugin = defineEnginePlugin(({ dom, config }) => {
  const { viewpoint, defaultView } = config;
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

  threeLayer.vector3ToCoordinate = function (coordinate: any, z: number, out: three.Vector3) {
    const TEMP_COORD = new maptalks.Coordinate(0, 0);
    const TEMP_POINT = new maptalks.Point(0, 0);
    const isArray = Array.isArray(coordinate);
    if (isArray) {
      // eslint-disable-next-line prefer-destructuring
      TEMP_COORD.x = coordinate[0];
      // eslint-disable-next-line prefer-destructuring
      TEMP_COORD.y = coordinate[1];
    } else if (!(coordinate instanceof maptalks.Coordinate)) {
      coordinate = new maptalks.Coordinate(coordinate);
    }
    const res = map.getGLRes ? map.getGLRes() : map.getGLZoom();
    let p = null;
    if (map.coordToPointAtRes) {
      p = map.pointAtResToCoordinate(isArray ? TEMP_COORD : coordinate, res, TEMP_POINT);
    } else {
      p = map.pointToCoordinate(isArray ? TEMP_COORD : coordinate, res, TEMP_POINT);
    }
    if (out) {
      out.x = p.x;
      out.y = p.y;
      out.z = z;
    }
    return { x: p.x, y: p.y, z };
  };

  const groupLayer = new maptalks.GroupGLLayer('group', [threeLayer], {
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
    },

    uninstall(engine) {}
  };
});

export function useMaptalks(entity?): MaptalksMap {
  return SceneContext.get(useEngine(entity).root, 'maptalks:map');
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
  return SceneContext.get(useEngine(entity).root, 'three:camera') as three.PerspectiveCamera;
}
export function useRenderer(entity?) {
  return SceneContext.get(useEngine(entity).root, 'three:renderer') as three.WebGLRenderer;
}
