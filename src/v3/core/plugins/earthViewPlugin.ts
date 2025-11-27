/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-27 18:22:16
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-27 20:04:36
 * @FilePath: \funcity-ide\src\v3\core\plugins\earthViewPlugin.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';
import { useMaptalks } from './maptalksPlugin';
import { ViewControlService, EarthService } from '../../common/service';
import { Earth } from '../../common/entitys/earth/earth';
import { ThreeLayer } from 'maptalks.three';
import * as THREE from 'three';
export const earthViewPlugin = defineEnginePlugin((options) => {
  const { earthAtmosphere, viewpoint, defaultView } = options;
  return {
    name: 'earthViewPlugin',
    async install(engine) {
      const map = useMaptalks();
      const viewserve = new ViewControlService(map, viewpoint);

      const earth = new Earth(earthAtmosphere);
      const existed = map.getLayer('skyBox');
      if (existed) {
        console.log('skyBox 图层已经存在了，不再重复添加');
        return;
      }
      const earthservice = new EarthService(map, earth);
      const threeLayerSky = new ThreeLayer('skyBox', {
        forceRenderOnMoving: false,
        forceRenderOnRotating: false,
        animation: true,
        geometryEvents: false,
        hitDetect: false,
        fps: 1,
        zIndex: -1
      });
      // eslint-disable-next-line sonarjs/no-identical-functions
      threeLayerSky.prepareToDraw = function (gl, scene) {
        scene.rotation.x = -Math.PI / 2;
      };
      threeLayerSky.addTo(map);
      console.log("log ~ earthViewPlugin.ts:40 ~ threeLayerSky:", threeLayerSky)

      engine.root.add(earth);
      engine.registerService('viewControlService', viewserve);
      engine.registerService('earthService', earthservice);

      SceneContext.provide(engine.root, 'view:view', viewserve);
      SceneContext.provide(engine.root, 'view:earth', earth);
      SceneContext.provide(engine.root, 'view:earthService', earthservice);
    }
  };
});

export function getView(entity?): any {
  const viewserve = SceneContext.get(useEngine(entity).root, 'view:view');
  if (!viewserve) return;
  const view = viewserve.getView();
  if (view.zoom < 6.2) {
    const mapcenter = SceneContext.get(useEngine(entity).root, 'view:earthService').mapCenter;
    view.center[0] = mapcenter.x;
    view.center[1] = mapcenter.y;
  }
  return view;
}

export function useViewService(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'view:view');
}

export function useEarth(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'view:earth');
}
