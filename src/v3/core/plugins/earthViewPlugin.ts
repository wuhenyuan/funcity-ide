import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';
import { useMaptalks } from './maptalksPlugin';
import { ViewControlService, EarthService } from '../../common/service';
import { Earth } from '../../common/entitys/earth/earth';

export const earthViewPlugin = defineEnginePlugin((options) => {
  const { earthAtmosphere, viewpoint } = options;
  return {
    name: 'earthViewPlugin',
    async install(engine) {
      const map = useMaptalks();
      const viewserve = new ViewControlService(map, viewpoint);
      const earth = new Earth(earthAtmosphere);
      engine.root.add(earth);
      engine.registerService('viewControlService', viewserve);
      engine.registerService('earthService', new EarthService(map, earth));

      SceneContext.provide(engine.root, 'view:view', viewserve);
      SceneContext.provide(engine.root, 'view:earth', earth);
    }
  };
});

export function getView(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'view:view').getView();
}

export function useViewService(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'view:view');
}

export function useEarth(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'view:earth');
}
