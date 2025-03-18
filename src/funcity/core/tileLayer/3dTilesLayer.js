/* eslint-disable radix */
/*
 * @Description:
 * @Author: Liu
 * @Date: 2024-05-11 15:40:35
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-12-12 11:08:34
 */

import '@maptalks/transcoders.draco';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.crn';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.ktx2';

import { Geo3DTilesLayer } from 'maptalks-gl';

// import { throttle } from 'lodash';
import { eventEmit } from '../eventHandle/eventHandle';
import { generateRandom } from '../../utils/common';
import Tools from '../../utils/Tools';

// export const formatColor = (rgb) => {
//   if (typeof rgb === 'string') {
//     const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
//     return [Number(match[1]) / 255, Number(match[2]) / 255, Number(match[3]) / 255];
//   }
//   const [r, g, b] = rgb.map((colorPart) => Math.round(colorPart * 255));
//   return `rgb(${r}, ${g}, ${b})`;
// };

/**
 * @class FTGeo3DTilesLayer
 * @classdesc 管理和操作3D Tiles图层的类
 *
 * @param {Object} viewer - 用于显示3D Tiles图层的viewer实例
 * @param {Object} options - 图层的配置选项
 * @param {string} options.id - 图层的唯一标识符
 * @param {Object} options.rightSideOptions - 右侧配置选项
 * @param {number} options.rightSideOptions.maxGPUMemory - GPU最大内存
 * @param {Array<number>} options.rightSideOptions.offset - 图层的偏移量
 * @param {string} options.rightSideOptions.url - 3D Tiles数据的URL地址
 * @param {number} options.rightSideOptions.heightOffset - 图层的高度偏移
 * @param {number} options.rightSideOptions.maximumScreenSpaceError - 最大屏幕空间误差
 * @param {Object} options.rightSideOptions.styleConfig - 样式配置
 * @param {string} options.rightSideOptions.styleConfig.fillKey - 填充属性键
 * @param {string} options.rightSideOptions.styleConfig.fillType - 填充类型 ('string'或'number')
 * @param {Object} options.rightSideOptions.styleConfig.filterArr - 过滤数组，基于填充类型
 * @param {Function} [options.onload] - 图层加载完成后的回调函数
 * @param {boolean} options.enable - 图层是否可见
 */
class FTGeo3DTilesLayer {
  /**
   * 构造函数
   * @param {Object} viewer - 地图的 Viewer 对象
   * @param {Object} options - 图层的配置选项
   */
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = JSON.parse(JSON.stringify(options));
    this.opts = null;
    this.layer = null;
    this.initOpts();
    this.initLayer(options);
  }

  initOpts(options) {
    const { maxGPUMemory, offset, url, heightOffset, maximumScreenSpaceError } =
      options ?? this.options.rightSideOptions;
    this.opts = {
      maxGPUMemory,
      offset,
      services: [
        {
          url,
          heightOffset,
          // ambientLight,
          maximumScreenSpaceError,
          environmentExposure: 1,
          unlit: false
        }
      ]
    };
    this.styleConfig = this.options.rightSideOptions.styleConfig;
    // eslint-disable-next-line no-unused-expressions
    // this.styleConfig.fillType === 'string'
    //   ? (this.styleConfig.filterArr = this.styleConfig.filterArrString)
    //   : (this.styleConfig.filterArr = this.styleConfig.filterArrNumber);
    if (options) {
      this.remove();
      this.initLayer(this.opts);
    }
  }

  /**
   * 初始化图层
   * @param {Object} options - 图层的配置选项
   * @param {string} [key] - 更新的选项键
   * @param {*} [value] - 更新的选项值
   */
  initLayer(options, key, value) {
    // 用户手动更改数据
    if (key && this.opts) {
      if (key.includes('offset')) {
        this.opts.offset[`${key.at(-2)}`] = value;
      } else if (this.opts[key]) {
        this.opts[key] = value;
      } else {
        this.opts.services[0][key] = value;
      }
    }
    this.layer = new Geo3DTilesLayer(this.options.id || generateRandom(), this.opts);
    this.layer.userdata = this.options;
    this.ftClickHandler = (e) => {
      const cp = { x: e.offsetX, y: e.offsetY };
      const pick = this.layer.identifyAtPoint(cp);
      if (pick[0]) {
        console.log(pick);
        eventEmit('sendInfo', { ...pick[0], options: this.options });
        // console.log(pick[0]);
        // this.highlight('id', [pick[0].data.id], { color: '#ffeeff' });
      }
    };
    this.viewer.map.removeEventListener('ft-click', this.ftClickHandler);
    this.viewer.map.addEventListener('ft-click', this.ftClickHandler);

    if (options.onload) {
      options.onload();
    }
    this.layer.castomClick = (e) => {
      console.log(e);
      eventEmit('sendInfo', e);
    };
    this.layer.addTo(this.viewer.groupLayer);
    this.switchVisible(options.enable);
    // this.showUserStyle = this.styleConfig.enable;
    // this.layer.once(
    //   'tileload',
    //   throttle(() => {
    //     this.updateMeshes(this.showUserStyle);
    //   }, 5000)
    // );
  }

  /**
   * 切换图层的可见性
   * @param {boolean} isShow - 是否显示图层
   */
  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  /**
   * 移除图层
   */
  remove() {
    this.viewer.groupLayer.removeLayer(this.layer);
    this.viewer.map.removeEventListener('ft-click', this.ftClickHandler);
    this.layer = null;
  }

  /**
   * 更新高亮的图层
   * @param {boolean} isOpen - 是否开启高亮
   */
  updateMeshes(isOpen) {
    this.layer.cancelAllHighlight();
    if (!isOpen) return;
    const highlightList = this.getHighLightList();
    this.layer.highlight(highlightList);
  }

  /**
   * @description 取消所有高亮
   */
  cancelAllHighlight() {
    this.layer.cancelAllHighlight();
  }

  /**
   * @description 取消高亮
   * @param {string | Array} keys 高亮id
   */
  cancelHighlight(keys) {
    let highlightKeys = keys;
    if (!Array.isArray(keys)) {
      highlightKeys = [keys];
    }
    this.layer.cancelHighlight(highlightKeys);
  }

  /**
   * 高亮图层中的特定构件
   * @param {string} fillKey - 用于高亮的属性键
   * @param {Array<string>} list - 要高亮的ID数组
   * @param {Object} options - 样式配置
   * @param {number} [options.opacity=1] - 高亮的不透明度
   * @param {string} [options.color='#ffffff'] - 高亮的颜色
   */
  highlight(fillKey, list, options = {}) {
    const opts = { opacity: 1, color: '#ffffff', ...options };
    const { opacity, color } = opts;
    const highlightList = list.map((v) => {
      return {
        color,
        id: v,
        key: fillKey,
        filter: (name) => {
          return name === v;
        },
        bloom: true,
        opacity
      };
    });
    // this.layer.highlight(highlightList);
    this.highlightSpark(highlightList, 6);
  }

  highlightSpark(highlightList, times) {
    let t = 0;
    if (this.timer) clearTimeout(this.timer);
    this.layer.setOpacity(0.5);
    const fn = (_pick) => {
      this.timer = setTimeout(() => {
        t += 1;
        if (t % 2 === 0) {
          this.layer.cancelAllHighlight();
        } else {
          this.layer.highlight(_pick);
        }
        if (times < t) {
          this.layer.cancelAllHighlight();
          this.layer.setOpacity(1);
        } else {
          fn.call(this, _pick);
        }
      }, 400);
    };
    fn(highlightList);
  }

  /**
   * @description 根据fillType返回highlightList
   */
  getHighLightList() {
    const { fillKey, filterArr, fillType } = this.styleConfig;
    let highlightList = [];
    if (fillType === 'string') {
      // eslint-disable-next-line sonarjs/no-identical-functions
      highlightList = Object.keys(filterArr).map((v) => {
        return {
          color: filterArr[v].color,
          id: v,
          key: fillKey,
          filter: (name) => {
            return name === v;
          },
          opacity: 1
        };
      });
    } else if (fillType === 'number') {
      const keys = Object.keys(filterArr).sort((a, b) => parseInt(a) - parseInt(b));
      if (keys.length < 1) return highlightList;
      const filterNumber = (min, max) => {
        return function (name) {
          const a = Number(name);
          // eslint-disable-next-line no-restricted-globals
          if (isNaN(a)) return false;
          return a > min && a <= max;
        };
      };
      for (let i = 1, len = keys.length; i < len; i += 1) {
        highlightList.push({
          color: filterArr[keys[i]].color,
          id: `${fillKey}-${keys[i - 1]}-${keys[i]}`,
          key: fillKey,
          filter: filterNumber(keys[i - 1], keys[i]),
          opacity: 1
        });
      }
    }
    return highlightList;
  }

  _updateMeshes(isOpen) {
    const { fillKey, filterArr } = this.styleConfig;
    if (!this.layer?.getRenderer()?.painter) return;
    this.paintedMeshes = this.layer.getRenderer().painter.getPaintedMeshes();
    if (!this.paintedMeshes) return;
    this.paintedMeshes = Object.values(this.paintedMeshes).flat();
    this.paintedMeshes.forEach((mesh) => {
      if (!mesh.originColor && mesh._realUniforms?.baseColorFactor) {
        Object.defineProperties(mesh, {
          originColor: {
            value: mesh._realUniforms.baseColorFactor,
            writable: false
          }
        });
      }
      // 切换填充类型，重置颜色
      // eslint-disable-next-line no-param-reassign
      mesh._realUniforms.baseColorFactor = mesh.originColor;
      if (!fillKey) return;
      if (!mesh.properties.batchTable[fillKey]) return;
      const meshName = mesh.properties.batchTable[fillKey][0];
      if (meshName && Object.hasOwn(filterArr, meshName)) {
        // eslint-disable-next-line no-param-reassign
        mesh._realUniforms.baseColorFactor = isOpen
          ? FTGeo3DTilesLayer.formatColorToArray(filterArr[meshName].color)
          : mesh.originColor;
      }
    });
  }

  /**
   * 更新图层配置
   * @param {string} key - 配置键
   * @param {*} value - 配置值
   */
  update(key, value) {
    switch (key) {
      case 'rightSideOptions':
        this.initOpts(value);
        break;
      case 'heightOffset':
        this.resetConfig(key, value);
        break;
      case 'offset[0]':
      case 'offset[1]':
      case 'url':
      case 'maxGPUMemory':
      case 'maximumScreenSpaceError':
        // case 'ambientLight':
        this.updateConfig(key, value);
        break;
      // case 'enable':
      //   this.showUserStyle = value;
      //   this.updateMeshes(this.showUserStyle);
      //   break;
      // case 'fillKey':
      //   this.styleConfig.fillKey = value.styleConfig.fillKey;
      //   this.updateMeshes(this.showUserStyle);
      //   break;
      // case 'fillType':
      //   this.styleConfig.filterArr =
      //     value.styleConfig.fillType === 'number'
      //       ? value.styleConfig.filterArrNumber
      //       : value.styleConfig.filterArrString;
      //   this.updateMeshes(this.showUserStyle);
      //   break;
      // case 'filterArrString':
      // case 'filterArrNumber':
      //   this.styleConfig.filterArr = value;
      //   Object.entries(this.styleConfig.filterArr).forEach((v) => {
      //     // eslint-disable-next-line no-param-reassign
      //     value[v[0]].color = FTGeo3DTilesLayer.formatColorToArray(v[1].color);
      //   });
      //   this.updateMeshes(this.showUserStyle);
      //   break;
      default:
        break;
    }
  }

  static formatColorToArray(color) {
    if (color instanceof Array) return color;
    const colorArr = Tools.parseColor(color);
    const result = Tools.normalizeRGB(...colorArr);
    result.push(1);
    return result;
  }

  resetConfig(key, value) {
    this.layer.updateService(0, {
      heightOffset: value
    });
  }

  updateConfig(key, value) {
    this.remove();
    this.initLayer(this.options, key, value);
  }

  /**
   * 重新加载图层
   * @param {Object} value - 重新加载时使用的配置
   */
  reload(value) {
    const laborIndex = this.viewer.funcity.layerHandler.labor.tilelayers.findIndex(
      (v) => v.options.id === this.options.id
    );
    this.viewer.funcity.layerHandler.labor.tilelayers.splice(laborIndex, 1);
    let tileData = value;
    if (!value.id) {
      this.options.rightSideOptions = JSON.parse(JSON.stringify(tileData));
      tileData = this.options;
    }
    this.layer.on('remove', () => {
      this.layer = null;
      this.viewer.funcity.layerHandler.loadTiles(tileData);
    });
    this.remove();
  }
}

export default FTGeo3DTilesLayer;
