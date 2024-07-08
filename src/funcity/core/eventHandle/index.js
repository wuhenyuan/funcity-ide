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

  emitEvent(type, state, callback) {
    const eventList = {
      switchScene: (res) => {
        this.switchScene(res, callback);
      },
      switchLayer: (res) => {
        this.switchLayerVisible(res, callback);
      }
    };
    eventList[type](state);
  }

  // // eslint-disable-next-line sonarjs/cognitive-complexity
  // switchScene(config, callback) {
  //   const formatresult = EventHandle.formatConfig(config);
  //   // 重置灯光
  //   this.lightHandler.resetLights(config.environment.lights);
  //   // 重置后处理
  //   this.postEffect.setSceneConfig(formatresult.specialEffects);
  //   // hdr
  //   this.envManager.setThreeHdr(formatresult.ambient);
  //   // 天空盒
  //   if (formatresult.skyBox) {
  //     Object.keys(formatresult.skyBox).forEach((v) => {
  //       this.envManager.skyBox[v] = formatresult.skyBox[v];
  //     });
  //   }
  //   let data = [];
  //   // eslint-disable-next-line sonarjs/cognitive-complexity
  //   config.layers.forEach((lyr) => {
  //     if (lyr.dataType === 'custom') {
  //       data = [
  //         ...data,
  //         ...lyr.layers.map((v) => {
  //           const res = JSON.parse(v);
  //           this.layerHandler.updateLayerStyle(res);
  //           return res;
  //         })
  //       ];
  //     } else if (lyr?.dataType === 'system') {
  //       lyr.layers.forEach((city) => {
  //         city.layers.forEach((v) => {
  //           if (v.rightSideOptions) {
  //             data.push({ id: v.id, enable: v.enable });
  //             const curtype = v.type === 'geojson' ? v.fileType : v.type;
  //             const updateLyrConfig = {
  //               ...v,
  //               fileName: v.name,
  //               url: `version-test/${v.minioUrl}`,
  //               // styleParams.dataType === 'polygon'
  //               //   ? `version-test/${v.minioUrl}`
  //               //   : `${this.viewer.baseUrl}version-test/${v.minioUrl}`,
  //               type: 'geojson',
  //               id: v.id,
  //               enable: v.enable,
  //               dataType: LayerHandler.getdataType(v),

  //               fileType: curtype,
  //               rightSideOptions:
  //                 typeof v.rightSideOptions === 'string'
  //                   ? JSON.parse(v.rightSideOptions)
  //                   : v.rightSideOptions
  //             };
  //             this.layerHandler.updateLayerStyle(updateLyrConfig);
  //           }
  //         });
  //       });
  //     } else if (lyr?.dataType === 'base') {
  //       lyr.layers.forEach((baselyr) => {
  //         console.log(baselyr);
  //         const curtilelyr = this.layerHandler.labor.tilelayers.filter((tl) => {
  //           return tl.options.name === baselyr.name;
  //         })[0];
  //         if (
  //           curtilelyr &&
  //           EventHandle.isneedUptadeBaseMap(
  //             curtilelyr.options.rightSideOptions,
  //             baselyr.rightSideOptions
  //           )
  //         ) {
  //           const currop =
  //             typeof baselyr.rightSideOptions === 'string'
  //               ? JSON.parse(baselyr.rightSideOptions)
  //               : baselyr.rightSideOptions;
  //           curtilelyr.reload(currop);
  //         }
  //       });
  //       data = [...data, ...lyr.layers];
  //     }
  //   });
  //   data.forEach((lyr) => {
  //     this.layerHandler.toggleLayer(lyr, lyr.enable);
  //   });
  //   this.viewer.map.animateTo(formatresult.defaultView);
  //   if (callback) {
  //     callback();
  //   }
  // }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  switchScene(config, callback) {
    const formatresult = EventHandle.formatConfig(config);
    const flytime = EventHandle.equalView(formatresult.defaultView, this.viewer.map.getView())
      ? 10
      : 2000;

    this.viewer.map.animateTo(
      formatresult.defaultView,
      {
        duration: flytime,
        easing: 'out'
      },
      (frame) => {
        if (frame.state.playState === 'finished') {
          // 重置灯光
          this.lightHandler.resetLights(config.environment.lights);
          // 重置后处理
          this.postEffect.setSceneConfig(formatresult.specialEffects);
          // hdr
          this.envManager.setThreeHdr(formatresult.ambient);
          // 天空盒
          if (formatresult.skyBox) {
            Object.keys(formatresult.skyBox).forEach((v) => {
              this.envManager.skyBox[v] = formatresult.skyBox[v];
            });
          }
          let data = [];
          // eslint-disable-next-line sonarjs/cognitive-complexity
          config.layers.forEach((lyr) => {
            if (lyr.dataType === 'custom') {
              data = [
                ...data,
                ...lyr.layers.map((v) => {
                  return JSON.parse(v);
                })
              ];
            } else if (lyr?.dataType === 'system') {
              lyr.layers.forEach((city) => {
                const layerconfig = [];
                city.layers.forEach((v) => {
                  if (v.rightSideOptions) {
                    const curtype = v.type === 'geojson' ? v.fileType : v.type;
                    const updateLyrConfig = {
                      ...v,
                      fileName: v.name,
                      url: `version-test/${v.minioUrl}`,
                      // styleParams.dataType === 'polygon'
                      //   ? `version-test/${v.minioUrl}`
                      //   : `${this.viewer.baseUrl}version-test/${v.minioUrl}`,
                      type: 'geojson',
                      id: v.id,
                      enable: v.enable,
                      dataType: LayerHandler.getdataType(v),

                      fileType: curtype,
                      rightSideOptions:
                        typeof v.rightSideOptions === 'string'
                          ? JSON.parse(v.rightSideOptions)
                          : v.rightSideOptions
                    };
                    data.push(updateLyrConfig);
                    layerconfig.push(updateLyrConfig);
                  }
                });
                city.layers = layerconfig;
              });
            } else if (lyr?.dataType === 'base') {
              data = [...data, ...lyr.layers];
            }
          });
          this.handleProcess(data.length);
          data.forEach((lyr) => {
            this.layerHandler.toggleLayer(lyr, lyr.enable);
            if (lyr.type === 'TileLayer' && lyr.layerType === 'wmts') {
              const curtilelyr = this.layerHandler.labor.tilelayers.filter((tl) => {
                return tl.options.name === lyr.name;
              })[0];
              if (
                curtilelyr &&
                EventHandle.isneedUptadeBaseMap(
                  curtilelyr.options.rightSideOptions,
                  lyr.rightSideOptions
                )
              ) {
                const currop =
                  typeof lyr.rightSideOptions === 'string'
                    ? JSON.parse(lyr.rightSideOptions)
                    : lyr.rightSideOptions;
                curtilelyr.reload(currop);
              }
            } else {
              this.layerHandler.updateLayerStyle(lyr);
            }
            this.curproecess += 1;
          });

          if (callback) {
            callback();
          }
        }
      }
    );
  }

  static equalView(view1map, view2map) {
    const viewobj = Object.keys(view1map);
    let res = true;
    viewobj.forEach((key) => {
      if (res) {
        if (view1map[key].length) {
          res = JSON.stringify(view1map[key]) === JSON.stringify(view2map[key]);
        } else {
          res = view1map[key] === view2map[key];
        }
      }
    });
    return res;
  }

  handleProcess(layerlength) {
    this.curproecess = 0;
    const processintercal = setInterval(() => {
      const curproecess = this.curproecess / layerlength;
      console.log(curproecess);
      // eslint-disable-next-line no-unused-expressions
      this.onLoadProcess && this.onLoadProcess(curproecess);
      if (curproecess === 1) {
        clearInterval(processintercal);
      }
    }, 500);
  }

  static isneedUptadeBaseMap(formerc, newc) {
    const newjson = typeof newc === 'string' ? JSON.parse(newc) : newc;
    if (JSON.stringify(formerc.maskOptions) !== JSON.stringify(newjson.maskOptions)) {
      return true;
    }
    if (formerc.url !== newjson.url) {
      return true;
    }
    return false;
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

  switchLayerVisible(list, callback) {
    list.forEach((lyr) => {
      this.layerHandler.toggleLayer(lyr, lyr.enable);
    });
    if (callback) callback();
  }
}
