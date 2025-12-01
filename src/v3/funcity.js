import { LayerHandleService, AtmosphereService, HdrService, LightService } from './common/service';

import { Engine } from './core/engine.ts';
// eslint-disable-next-line import/extensions
import { loadingTrackerPlugin, maptalksPlugin, earthViewPlugin } from './core/plugins';
// eslint-disable-next-line import/extensions
import { tagSystemPlugin } from './core/plugins/tagSystem/tagSystemPlugin';
import { commonCommands } from './common/command/index.ts';
import { useLoadingTrackerService } from './core/plugins/loadingTracker/index.ts';

// 临时使用，后续删除
// import defaultConfig from './defaultConfig';

export default class Funcity {
  constructor(dom, config, baseUrl, styleList, options = {}) {
    this.dom = dom;
    this.config = Funcity.formatConfig(config);
    this.baseUrl = baseUrl;
    this.styleList = styleList;
    this.options = options;
    this.initEngine();
    window.funcity = this;
    // 临时躲避fteapp的检测
    this.viewer = { funcity: { map: { on: () => {}, getView: () => {} } } };
  }

  // eslint-disable-next-line consistent-return
  initEngine() {
    if (!(this.dom instanceof HTMLElement)) return undefined;
    const { layers, sky, earthAtmosphere, viewpoint, ambient, lights, defaultView } = this.config;
    const engine = new Engine();
    const loadingTracker = useLoadingTrackerService();
    // loadingTracker.reportProgress('enginestart', 10, 100);
    engine
      .use(maptalksPlugin({ dom: this.dom, config: this.config })) // 注入map依赖
      .use(loadingTrackerPlugin(this.baseUrl)) // 加载进度模块
      .use(tagSystemPlugin())
      .use(earthViewPlugin({ earthAtmosphere, viewpoint, defaultView })); // 标签系统

    engine.registerService('atmoisphere', new AtmosphereService(sky));
    engine.registerService('lights', new LightService(lights));
    engine.registerService('hdr', new HdrService(ambient));
    engine.registerService('layerhandler', new LayerHandleService(layers, this.styleList));
    engine.onStartedSignal.add(() => {
      // loadingTracker.reportProgress('enginestart', 100, 100);
    });
    engine.onEntityAddedSignal.add((entity) => {
      if (entity.userData.__initData__?.name === '底图') {
        setTimeout(() => {
          const earthservice = engine.getService('earthService');
          earthservice.mapZoom = defaultView.zoom;
          earthservice.mapType = defaultView.zoom >= 6 ? 'earth' : 'tile';
          earthservice.mapCenter = { x: defaultView.center[0], y: defaultView.center[1] };
          earthservice.updateView();
        }, 1500);
      }
    });
    loadingTracker.onTotalProgressChanged.add((progress) => {
      // eslint-disable-next-line no-unused-expressions
      this.options.onloadprocess && this.options.onloadprocess(progress);
    });
    engine.start(true);
    engine.registerCommand(commonCommands);
    this.engine = engine;
    window.engine = engine;
  }

  // 临时使用，新配置更新后删除
  static formatConfig(config) {
    const params = config;
    const { viewpoint } = params.maptalksMap;
    const { ambient, sky, earthAtmosphere, lights } = params.environment;

    const data = {
      defaultView: {
        bearing: viewpoint.roams.length > 0 ? viewpoint.roams[0].bearing : 47.92,
        center: viewpoint.roams.length > 0 ? viewpoint.roams[0].center : [114.382389, 22.722853],
        pitch: viewpoint.roams.length > 0 ? viewpoint.roams[0].pitch : 79.7,
        zoom: viewpoint.roams.length > 0 ? viewpoint.roams[0].zoom : 18.24
      },
      ambient,
      sky,
      viewpoint,
      earthAtmosphere,
      lights
    };
    return {
      layers: params.layers,
      ...data
    };
  }
}
