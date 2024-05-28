/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-28 14:36:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-16 17:42:06
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// import { setMinioUrl } from '../../config';
import LayerHandler from '../LayerHandler';

export default class EventHandle {
  constructor(viewer, handles) {
    const handlekeys = Object.keys(handles);
    handlekeys.forEach((k) => {
      this[k] = handles[k];
    });
    this.viewer = viewer;
    this.map = viewer.map;
  }

  emitEvent(type, state) {
    const eventList = {
      switchScene: (res) => {
        this.switchScene(res);
      },
      switchLayer: (res) => {
        this.switchLayerVisible(res);
      }
    };
    eventList[type](state);
  }

  switchScene(config) {
    const formatresult = EventHandle.formatConfig(config);
    // 重置灯光
    this.lightHandler.resetLights(config.environment.lights);
    // 重置后处理
    this.postEffect.setSceneConfig(formatresult.specialEffects);
    // hdr
    this.envManager.setThreeHdr(formatresult.ambient);

    let data = [];
    // eslint-disable-next-line sonarjs/cognitive-complexity
    config.layers.forEach((lyr) => {
      if (lyr.dataType === 'custom') {
        data = [...data, ...lyr.layers.map((v) => JSON.parse(v))];
      } else if (lyr?.dataType === 'system') {
        lyr.layers.forEach((city) => {
          city.layers.forEach((v) => {
            const getDefaultParam = (options, filetype) => ({
              ...options,
              fileType: filetype,
              fileName: options.name,
              url: `version-test/${options.minioUrl}`,
              type: 'geojson',
              id: options.id,
              enable: options.enable,
              dataType: LayerHandler.getdataType(options)
            });
            const curtype = v.type === 'geojson' ? v.fileType : v.type;
            data.push(getDefaultParam(v, curtype));
          });
        });
      } else if (lyr?.dataType === 'base') {
        data = [
          ...data,
          ...lyr.layers.map((basemap) => {
            const curtilestyle = JSON.parse(basemap.rightSideOptions);
            const curbm = basemap;
            curbm.rightSideOptions = curtilestyle;
            curbm.tileType = 'baseMap';
            return curbm;
          })
        ];
      }
    });
    data.forEach((lyr) => {
      this.layerHandler.toggleLayer(lyr, lyr.enable);
    });
    this.viewer.map.setView(formatresult.defaultView);
  }

  static formatConfig(config) {
    const params = config;

    const { dirctionLight, shadow, viewpoint, specialEffects } = params.maptalksMap.options;
    const { ambient, skyBox } = params.environment;

    const data = {
      defaultView: {
        bearing: viewpoint.roams.length > 0 ? viewpoint.roams[0].bearing : 47.92,
        center: viewpoint.roams.length > 0 ? viewpoint.roams[0].center : [114.382389, 22.722853],
        pitch: viewpoint.roams.length > 0 ? viewpoint.roams[0].pitch : 79.7,
        zoom: viewpoint.roams.length > 0 ? viewpoint.roams[0].zoom : 18.24
      },
      extent: params.maptalksMap.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
      ambient,
      dirctionLight,
      shadow,
      skyBox,
      viewpoint,
      specialEffects
    };
    return {
      layers: params.layers,
      ...data
    };
  }

  switchLayerVisible(list) {
    list.forEach((lyr) => {
      this.layerHandler.toggleLayer(lyr, lyr.enable);
    });
  }
}
