import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';
import { useMaptalks } from './maptalksPlugin';
import { ViewControlService, EarthService } from '../../common/service';
import { Earth } from '../../common/entitys/earth/earth';

export const earthViewPlugin = defineEnginePlugin((options) => {
  const { earthAtmosphere, viewpoint, defaultView } = options;
  return {
    name: 'earthViewPlugin',
    async install(engine) {
      const map = useMaptalks();
      const viewserve = new ViewControlService(map, viewpoint);

      const earth = new Earth(earthAtmosphere);
      const earthservice = new EarthService(map, earth);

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
