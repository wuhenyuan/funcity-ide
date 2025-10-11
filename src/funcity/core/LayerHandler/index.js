/* eslint-disable no-param-reassign */
/* eslint-disable no-new */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-28 14:36:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-05-08 17:27:42
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import FTArcGISLayer from '../tileLayer/arcTilesLayer';
import FTGeo3DTilesLayer from '../tileLayer/3dTilesLayer';
// eslint-disable-next-line import/no-cycle
import GeoLineLayer from '../vtLayer/geoLineLayer';
import GeoPolygonLayer from '../vtLayer/GeoPolygonLayer';
import GeoPointLayer from '../vtLayer/geoPointLayer';
import BaseTileLayer from '../tileLayer/BaseTileLayer';
import FTWmsTileLayer from '../tileLayer/wmsTileLayer';
import ModelLayer from './ModelLayer';
import IndexDBCache from './indexDBCache';
import { setMinioUrl } from '../../config';
import { LineGeojsonRightOptions, PolygonGeojsonRightOptions } from '../../config/default';
import GuassainLayer from './GuassainLayer';
import WeatherLayer from './WeatherLayer';
import SpaceEffectsLayer from './spaceEffectsLayer';
import { eventEmit, addEventListener } from '../eventHandle/eventHandle';
import ThreeTerrainLayer from './ThreeTerrainLayer';

export default class LayerHandler {
  constructor(viewer, styleList, options) {
    this.styleList = styleList;
    this.viewer = viewer;
    this.onLoadProcess = options.onloadprocess;
    this.map = viewer.map;
    this.labor = {
      tilelayers: [],
      ft3dtilesLabor: []
    };
    this.citys = [];
    this.initLabor();
    this.initEvent();
    this.curLayers = {};
  }

  setStyleList(styleList) {
    this.styleList = styleList;
  }

  // 初始化图层
  initLayers(layers = [], type = 'edit') {
    if (!Array.isArray(layers) || !layers[0]) return null;
    const lyrsdata = this.formatLayerData(layers, type);
    const lyrconfig = { layers: lyrsdata[0], type };
    this.indexDB = new IndexDBCache(this.loadLayers.bind(this, lyrconfig));
    return lyrsdata[1];
  }

  loadLayers(lyrsdata) {
    lyrsdata.layers = lyrsdata.layers.filter((item) => item.type !== 'earthEffects');
    if (lyrsdata.layers.length > 0) {
      this.handleProcess(lyrsdata);
    }
    if (lyrsdata.type !== 'reset') {
      lyrsdata.layers.forEach((layer) => {
        this.loadLayerByType(layer);
      });
    }
  }

  formatLayerData(layers, type) {
    let data = [];
    // eslint-disable-next-line sonarjs/cognitive-complexity
    layers.forEach((lyr) => {
      if (lyr.dataType === 'custom') {
        data = [...data, ...lyr.layers.map((v) => JSON.parse(v))];
      } else if (lyr?.dataType === 'system') {
        lyr.layers.forEach((city) => {
          const layerconfig = [];
          city.layers.forEach((v) => {
            if (v.minioUrl === null) return;
            const curtype = v.type === 'geojson' ? v.fileType : v.type;
            const curstyle = this.styleList.filter((st) => {
              return st.type === curtype;
            })[0];
            let param = null;
            const getDefaultParam = (options, filetype, rightSideOptions) => {
              const assetsurl = this.viewer.funcity.options.prefix
                ? this.viewer.funcity.options.prefix
                : '';
              return {
                ...options,
                fileType: filetype,
                rightSideOptions,
                fileName: options.name,
                url: `${
                  this.viewer.funcity.options.prefix || options.minioUrl.includes('assets')
                    ? assetsurl
                    : 'version-test/'
                }${options.minioUrl}`,
                // styleParams.dataType === 'polygon'
                //   ? `version-test/${v.minioUrl}`
                //   : `${this.viewer.baseUrl}version-test/${v.minioUrl}`,
                type: 'geojson',
                id: options.id,
                enable: options.enable,
                dataType: LayerHandler.getdataType(options)
              };
            };

            if (!curstyle && v.rightSideOptions) {
              const copyvrightSideOptions =
                typeof v.rightSideOptions === 'string'
                  ? JSON.parse(v.rightSideOptions)
                  : v.rightSideOptions;
              param = getDefaultParam(v, curtype, copyvrightSideOptions);
              if (this.viewer.showType !== 'view') {
                param.enable = false;
              }
            } else if (curstyle) {
              // const styleParams = LayerHandler.getDefaultParams(v);
              // const vrightOpt = v.rightSideOptions ?
              // const currightOpt = type === "init" ? v.rightSideOptions
              let currightopt = curstyle.rightSideOptions;
              if (v.rightSideOptions && type === 'init') {
                currightopt =
                  typeof v.rightSideOptions === 'string'
                    ? JSON.parse(v.rightSideOptions)
                    : v.rightSideOptions;
              }
              param = getDefaultParam(v, curtype, currightopt);
              // param.enable = true;
            } else if (!curstyle) {
              const fileType = LayerHandler.getdataType(v);
              const rightOpts = LayerHandler.getDefaultRightOptions(fileType);
              param = getDefaultParam(v, curtype, rightOpts);
              param.enable = false;
            }
            if (param) {
              if (
                !this.citys.filter((curcity) => curcity.name === city.name)[0] ||
                type === 'update'
              ) {
                data.push(param);
              }
              layerconfig.push(param);
            }
          });
          // eslint-disable-next-line no-param-reassign
          city.layers = layerconfig;
          if (type !== 'reset') {
            this.citys.push({
              name: city.name,
              data: city.layers.filter((ly) => {
                return ly.name === '区划';
              })[0]
            });
          }
        });
      } else if (lyr?.dataType === 'base') {
        data = [
          ...data,
          ...lyr.layers.map((basemap) => {
            let curtilestyle =
              Object.prototype.toString.call(basemap.rightSideOptions) === '[object String]'
                ? JSON.parse(basemap.rightSideOptions)
                : basemap.rightSideOptions;
            if (basemap.name === '底图' && type === 'edit') {
              const filterstyle = this.styleList.filter((st) => {
                return st.type === 'baseMap';
              })[0];
              if (filterstyle) curtilestyle = filterstyle.rightSideOptions;
            } else if (basemap.name === '底图标注' && type === 'edit') {
              const filterstyle = this.styleList.filter((st) => {
                return st.type === 'baseMapFont';
              })[0];
              if (filterstyle) curtilestyle = filterstyle.rightSideOptions;
            }
            const curbm = basemap;
            curbm.rightSideOptions = curtilestyle;
            curbm.tileType = 'baseMap';
            return curbm;
          })
        ];
      }
    });
    return [data, layers];
  }

  static getDefaultRightOptions(type) {
    if (!type) throw new Error('没有该类型');
    let options = null;
    switch (type) {
      case 'line':
        options = LineGeojsonRightOptions;
        break;
      case 'polygon':
        options = PolygonGeojsonRightOptions;
        break;
      default:
        break;
    }
    return options;
  }

  static getdataType(lyr) {
    const polygonTypes = ['建筑', '绿地', '水系', '区划'];
    const lineTypes = [
      '地铁',
      '铁路',
      '一级道路',
      '人行道',
      '高速公路',
      '国道',
      '其他道路',
      '省道',
      '县道'
    ];
    let dataType = '';
    if (polygonTypes.includes(lyr.name)) {
      dataType = 'polygon';
    } else if (lineTypes.includes(lyr.name)) {
      dataType = 'line';
    }
    if (!dataType) return null;
    return dataType;
  }

  // 根据不同图层初始化
  loadLayerByType(config) {
    switch (config.type) {
      case 'geojson':
        // window.typeUrl = config.url;
        this.indexDB.cacheData(setMinioUrl(config.url, this.viewer.baseUrl)).then((res) => {
          config.oringinUrl = config.url;
          config.url = res;
          this.loadGeojson(config, { isinit: true });
        });
        break;
      case 'TileLayer':
        this.loadTiles(config);
        break;
      case '3DTilesLayer':
        this.load3DTiles(config);
        break;
      case 'pointcloudlayer':
        this.load3DTiles(config);
        break;
      case 'BimLayer':
        this.load3DTiles(config);
        break;
      case '矢量切片':
        break;
      case '地形服务':
        break;
      case 'ModelLayer':
        this.loadModel(config);
        break;
      case 'GaussianSplatsLayer':
        this.loadGussain(config);
        break;
      case 'Weather':
        this.loadWeatherLayer(config);
        break;
      case 'spaceEffects':
        this.loadSpaceEffectsLayer(config);
        break;
      case 'TerrainService':
        this.loadTerrain(config);
        break;
      default:
        break;
    }
  }

  // 加载geojson数据
  loadGeojson(data, options) {
    this.curLayers[data.id] = data;

    const _this = this;
    if (data.dataType === 'line') {
      this.labor.geoLineLabor.initLayerByConfig(data, {
        isinit: options.isinit,
        onload: () => {
          _this.curproecess += 1;
        }
      });
    } else if (data.dataType === 'point') {
      this.labor.geoPointLabor.initLayerByConfig(data, {
        isinit: options.isinit,
        onload: () => {
          _this.curproecess += 1;
        }
      });
    }
    if (data.dataType === 'polygon') {
      _this.labor.geoPolygonLabor.initLayerByConfig(data, {
        isinit: options.isinit,
        onload: () => {
          this.curproecess += 1;
        }
      });
    }
  }

  // 加载tiles数据
  loadTiles(data) {
    this.curLayers[data.id] = data;
    const _this = this;
    switch (data.layerType) {
      case 'wmts':
        this.labor.tilelayers.push(
          new BaseTileLayer(this.viewer, {
            ...data,
            onload: () => {
              _this.curproecess += 1;
            }
          })
        );
        break;
      case 'wms':
        this.labor.tilelayers.push(
          new FTWmsTileLayer(this.viewer, {
            ...data,
            onload: () => {
              _this.curproecess += 1;
            }
          })
        );
        break;
      case 'arcgis':
        this.labor.tilelayers.push(
          new FTArcGISLayer(this.viewer, {
            ...data,
            onload: () => {
              _this.curproecess += 1;
            }
          })
        );
        break;
      // case 'geo3dTiles':
      //   this.labor.tilelayers.push(
      //     new FTGeo3DTilesLayer(this.viewer, {
      //       ...data,
      //       onload: () => {
      //         _this.curproecess += 1;
      //       }
      //     })
      //   );
      //   break;
      default:
        break;
    }
  }

  load3DTiles(data) {
    this.curLayers[data.id] = data;
    const _this = this;
    this.labor.ft3dtilesLabor.push(
      new FTGeo3DTilesLayer(this.viewer, {
        ...data,
        onload: () => {
          _this.curproecess += 1;
        }
      })
    );
  }

  loadModel(data, isDebugger = false) {
    if (!isDebugger) {
      this.curLayers[data.id] = data;
    }
    const _this = this;
    this.labor.modelLabor.initLayerByConfig({
      ...data,
      onload: () => {
        _this.curproecess += 1;
      }
    });
  }

  // 加载地形服务
  loadTerrain(data) {
    const _this = this;
    this.labor.terrainLabor.initLayerByConfig({
      ...data,
      onload: () => {
        _this.curproecess += 1;
      }
    });

    // this.terrainLayer.initTerrain(data);
  }

  loadGussain(data) {
    this.curLayers[data.id] = data;
    const _this = this;
    this.labor.gussainLabor.initLayerByConfig({
      ...data,
      onload: () => {
        _this.curproecess += 1;
      }
    });
  }

  loadWeatherLayer(data) {
    this.curLayers[data.id] = data;
    const _this = this;
    this.labor.weatherLabor.initLayerByConfig({
      ...data,
      onload: () => {
        _this.curproecess += 1;
      }
    });
  }

  loadSpaceEffectsLayer(data) {
    this.curLayers[data.id] = data;
    const _this = this;
    this.labor.SpaceEffectslabor.initLayerByConfig({
      ...data,
      onload: () => {
        _this.curproecess += 1;
      }
    });
  }

  // labor是不同图层的主管集合，有需要可以加
  initLabor() {
    const threeLayer = this.map.getLayer('group').getLayer('threeLayer');
    this.labor.geoPolygonLabor = new GeoPolygonLayer(this.viewer);
    this.labor.geoLineLabor = new GeoLineLayer(this.viewer, threeLayer);
    this.labor.geoPointLabor = new GeoPointLayer(this.viewer);
    this.labor.modelLabor = new ModelLayer(this.viewer);
    this.labor.gussainLabor = new GuassainLayer(this.viewer);
    this.labor.weatherLabor = new WeatherLayer(this.viewer);
    this.labor.SpaceEffectslabor = new SpaceEffectsLayer(this.viewer);
    this.labor.terrainLabor = new ThreeTerrainLayer(this.viewer);
  }

  // 处理对图层的事件
  initEvent() {
    addEventListener('getDataProps', (res) => {
      const curlayer = this.getLayerById(res.id);
      if (curlayer && curlayer.dataProps) {
        eventEmit('sendDataProps', { dataType: res.dataType, dataProps: curlayer.dataProps });
      } else {
        eventEmit('sendDataProps', new Error('无法找到该图层或该图层无属性值'));
      }
    });
  }

  getLayerById(id) {
    const curlayer = this.curLayers[id];
    if (curlayer) {
      const labor = this.getLaborByType(curlayer);
      if (Array.isArray(labor) && labor.length > 0) {
        return labor.find((item) => curlayer.id === item.options.id);
      }
      return this.getLaborByType(curlayer).getEntityById(id);
    }
    return {};
  }

  // 根据数据类型获取主管labor
  getLaborByType(lyr) {
    let labor = null;
    if (lyr.type === 'geojson' && lyr.dataType === 'line') {
      labor = this.labor.geoLineLabor;
    }
    if (lyr.type === 'geojson' && lyr.dataType === 'polygon') {
      labor = this.labor.geoPolygonLabor;
    }
    if (lyr.type === 'geojson' && lyr.dataType === 'point') {
      labor = this.labor.geoPointLabor;
    }
    if (lyr.type === 'TileLayer') {
      labor = this.labor.tilelayers;
    }
    if (lyr.type === '3DTilesLayer') {
      labor = this.labor.ft3dtilesLabor;
    }
    if (lyr.type === 'ModelLayer') {
      labor = this.labor.modelLabor;
    }
    if (lyr.type === 'GaussianSplatsLayer') {
      labor = this.labor.gussainLabor;
    }
    if (lyr.type === 'Weather') {
      labor = this.labor.weatherLabor;
    }
    if (lyr.type === 'spaceEffects') {
      labor = this.labor.SpaceEffectslabor;
    }
    if (lyr.type === 'TerrainService') {
      labor = this.labor.terrainLabor;
    }
    return labor;
  }

  getTileByOpt(layer) {
    return this.labor.tilelayers.filter((lyr) => {
      return lyr.options.id === layer.id;
    })[0];
  }

  get3dTileByOpt(layer) {
    return this.labor.ft3dtilesLabor.filter((lyr) => {
      return lyr.options.id === layer.id;
    })[0];
  }

  // 跳转到图层范围
  // eslint-disable-next-line sonarjs/cognitive-complexity
  fitExtentToLayer(layer) {
    if (!layer) return;

    this.viewer.earth.viewControl.isResetCenter = false;
    if (layer.layers) {
      this.fitExtentToLayer(layer.layers[0]);
    } else {
      // let curlayer = layer;
      // if (!layer.type) {
      const curlayer = this.curLayers[layer.id];
      if (!curlayer) return;
      // }
      let extent;
      switch (curlayer.type) {
        case 'TileLayer':
          break;
        case '3DTilesLayer':
        case 'pointcloudlayer':
        case 'BimLayer':
          extent = this.get3dTileByOpt(curlayer).layer[layer.id].getExtent(0);
          this.get3dTileByOpt(curlayer).map.fitExtent(extent);
          break;
        case 'geojson':
          this.getLaborByType(curlayer).fitExtent(curlayer);
          break;
        case 'ModelLayer':
        case 'Weather':
        case 'GaussianSplatsLayer':
        case 'spaceEffects':
          this.getLaborByType(curlayer).fitExtent(layer);
          break;
        case '瓦片图层':
        case '矢量切片':
        case '地形服务':
          break;
        default:
          break;
      }
    }
  }

  // 控制图层显示隐藏
  toggleLayer(layer, isBool, isChangeConfig = true) {
    if (!layer) return;

    if (layer.layers) {
      layer.layers.forEach((lyr) => {
        this.toggleLayer(lyr, lyr.enable);
      });
    } else {
      if (layer.type === 'TerrainService') {
        this.labor.terrainLabor.toggle(isBool);
        return;
      }
      if (isChangeConfig) {
        this.curLayers[layer.id].enable = isBool;
      }
      const curlayer = this.curLayers[layer.id];
      if (!curlayer) return;
      switch (curlayer.type) {
        case 'TileLayer':
          this.getTileByOpt(curlayer).switchVisible(isBool);
          break;
        case '3DTilesLayer':
        case 'BimLayer':
        case 'pointcloudlayer':
          this.get3dTileByOpt(curlayer).switchVisible(isBool);
          break;
        case 'ModelLayer':
        case 'GaussianSplatsLayer':
        case 'Weather':
        case 'spaceEffects':
        case 'geojson':
          this.getLaborByType(curlayer).toggle(curlayer.id, isBool);
          break;
        case '矢量切片':
          break;
        default:
          break;
      }
    }
  }

  removeLayer(lyr) {
    if (lyr.layers) {
      lyr.layers.forEach((layer) => {
        this.remove(layer);
      });
      this.citys = this.citys.filter((item) => {
        return item.name !== lyr.name;
      });
    } else {
      this.remove(lyr);
    }
  }

  updateLayerStyle(config) {
    const curlayer = this.curLayers[config.id];
    if (!curlayer) return;
    this.toggleLayer(config, config.enable);
    if (
      curlayer &&
      JSON.stringify(curlayer.rightSideOptions) === JSON.stringify(config.rightSideOptions)
    ) {
      return;
    }
    if (config.type === 'geojson') {
      switch (config.dataType) {
        case 'polygon':
          this.getLaborByType(config).update(
            config.id,
            'rightSideOptions',
            config.rightSideOptions
          );
          break;
        case 'line':
        case 'point':
          this.getLaborByType(config).update(config.id, 'renderType', config);
          break;
        default:
          break;
      }
    } else if (['ModelLayer', 'GaussianSplatsLayer', 'Weather'].includes(config.type)) {
      this.getLaborByType(config).update(config.id, 'rightSideOptions', config.rightSideOptions);
    } else if (config.type === 'TileLayer' && config.layerType === 'geo3dTiles') {
      this.getTileByOpt(config).update(config.id, 'rightSideOptions', config.rightSideOptions);
      // this.getLaborByType(config).update(config.id, 'rightSideOptions', config.rightSideOptions);
    } else if (['3DTilesLayer', 'pointcloudlayer', 'BimLayer'].includes(config.type)) {
      this.getTileByOpt(config).update(config.id, 'rightSideOptions', config.rightSideOptions);
    }
    this.curLayers[config.id] = config;
  }

  updateLayersStyle(layers) {
    if (!Array.isArray(layers) || !layers[0]) return null;
    const lyrsdata = this.formatLayerData(layers, 'update');
    lyrsdata[0].forEach((lyr) => {
      this.updateLayerStyle(lyr);
    });
    return lyrsdata[1];
  }

  // 删除图层
  remove(lyr) {
    switch (lyr.type) {
      case 'geojson':
      case 'ModelLayer':
      case 'GaussianSplatsLayer':
      case 'Weather':
      case 'spaceEffects':
        this.getLaborByType(lyr).remove(lyr.id);
        break;
      case '3DTilesLayer':
        this.get3dTileByOpt(lyr).remove();
        this.labor.ft3dtilesLabor.splice(
          this.labor.ft3dtilesLabor.findIndex((v) => v.options.id === lyr.id),
          1
        );
        break;
      case 'TileLayer':
        this.getTileByOpt(lyr).remove();
        this.labor.tilelayers.splice(
          this.labor.tilelayers.findIndex((v) => v.options.id === lyr.id),
          1
        );
        break;
      case 'TerrainService':
        this.getLaborByType(lyr).remove();
        break;
      default:
        break;
    }
    delete this.curLayers[lyr.id];
  }

  handleProcess(lyrsdata) {
    const layerlength = lyrsdata.layers.length;
    const { type } = lyrsdata;
    this.curproecess = 0;
    const st = new Date();
    const processintercal = setInterval(() => {
      const curproecess = this.curproecess / layerlength;
      // eslint-disable-next-line no-unused-expressions
      this.onLoadProcess && this.onLoadProcess(curproecess);
      if (curproecess === 1) {
        const et = new Date();
        console.log((et - st) / 1000);
        clearInterval(processintercal);
        const showGuide = JSON.parse(localStorage.getItem('showGuide'));
        if (!showGuide || !showGuide?.addCityGuide) {
          localStorage.setItem(
            'showGuide',
            JSON.stringify({ addCityGuide: true, editorGuide: false })
          );
          eventEmit('openGuide', 'cityGuide');
        } else if (!showGuide.editorGuide) {
          eventEmit('openGuide', 'editorGuide');
        }

        setTimeout(() => {
          this.viewer.map.fire('resourceRendered');
          if (type === 'edit') {
            this.fitExtentToLayer(lyrsdata.layers[0]);
          }
        }, 1000);
        // let isfly = false;
        // this.labor.geoPolygonLabor.entities.forEach((e) => {
        //   if (!isfly && type === 'edit') {
        //     if (e.layer?.getExtent()) {
        //       this.map.fitExtent(e.layer.getExtent());
        //     }
        //     isfly = true;
        //   }
        // });
        // setTimeout(() => {
        //   this.viewer.map.fire('resourceRendered');
        // }, 1000);
      }
    }, 500);
  }
}
