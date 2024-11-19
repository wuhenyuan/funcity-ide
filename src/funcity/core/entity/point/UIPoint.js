/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-11-19 10:58:48
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';

/**
 * UIPoint 类，用于在 Map 中管理和渲染点图层,支持gif/jpg/png/webp等多种图片。
 */
class UIPoint {
  /**
   * 初始化UIPoint图层。
   * @param {funcity.viewer} viewer - Viewer 对象。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Object} options.config - 图层的样式配置选项。
   * @param {Object} options.options - 图层的其他选项。
   * @param {GeoJSON} options.options.data - 需要展示的数据，通常为 GeoJSON 格式的数组。
   * @param {boolean} options.options.isinit - 是否初始化地图视图，`true` 表示初始化，`false` 表示不初始化。
   * @param {Object} eventBus - 用于事件传递的事件总线，可选项
   */
  constructor(viewer, options, eventBus) {
    this.viewer = viewer;
    this.geojson = options.options.data;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.markers = [];
    this.dataProps = [];
    this._create(options.config, options.options);
  }

  /**
   * @description 根据配置创建UIMarker
   * @param {object} config 配置信息
   * @param {object} options 额外option
   */
  _create(config, options) {
    const { rightSideOptions } = config;
    const style = rightSideOptions.normalStyle || {};

    // 性能测试代码
    // for (let i = 0; i < 1000; i++) {
    //   options.data.features.push({
    //     type: 'Feature',
    //     geometry: {
    //       type: 'Point',
    //       coordinates: [113.56168191051734 + Math.random() * 2, 22.809807951886768 + Math.random() * 2, 15]
    //     },
    //     properties: {}
    //   });
    // }
    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    // 计算extent
    this.computeExtent(markerList);

    const markeFile = this.setResUrl(style.markerFile);
    const markerWidth = style.markerWidth || 40;
    const markerHeight = style.markerHeight || 40;
    const markerOffsetX = style.markerTextOffsetX || 0;
    const markerOffsetY = style.markerOffsetY || 0;
    const markerTextKey = style.markerTextKey || '';
    const markerTextColor = style.markerText?.fontColor || '#fff';
    const markerTextSize = style.markerText?.fontSize || '14px';
    const markerTextOffsetX = style.markerTextOffsetX || 0;
    const markerTextOffsetY = style.markerTextOffsetY || 0;
    const markerTextWeight = style.markerText?.fontWeight || 500;
    const markerTextFontStyle = style.markerText?.fontStyle || 'normal';
    const markerTextFontFamily = style.markerText?.fontFamily || 'Microsoft YaHei';
    const markerTextFontOpacity = style.markerText?.globalAlpha || 1;
    this.dataProps = Object.keys(markerList[0].properties);
    markerList.forEach((marker) => {
      const uiMarker = new maptalks.ui.UIMarker(marker.getCoordinates(), {
        minZoom: rightSideOptions.minZoom || 0,
        maxZoom: rightSideOptions.maxZoom || 22,
        altitude: rightSideOptions.altitude || 0,
        content: `<div style="width: 150px; height: 150px; display: flex; justify-content: center; align-items: center">
                    <div
                       style='background: url(${markeFile}) no-repeat;
                       transform: translate(${markerOffsetX}px, ${markerOffsetY}px);
                       width: ${markerWidth}px;
                       height: ${markerHeight}px;
                       position: relative;
                       background-size: 100% 100%;'
                      >
                    </div>
                    <span
                         style="position: absolute;
                         text-align: center;
                         transform: translate(${-markerTextOffsetX}px, ${-markerTextOffsetY}px);
                         font-size: ${markerTextSize};
                         font-weight: ${markerTextWeight};
                         font-style: ${markerTextFontStyle};
                         font-family: ${markerTextFontFamily};
                         color: ${markerTextColor};
                         opacity: ${markerTextFontOpacity}"
                      >
                      ${marker.properties[markerTextKey] ?? ''}
                    </span>
                  </div>`,
        // content: `<img src=${markeFile} style='width: ${markerWidth}px; height: ${markerHeight}px;'/>`,
        verticalAlignment: 'middle',
        horizontalAlignment: 'middle',
        collision: style.collision || false,
        collisionFadeIn: false
      });
      uiMarker.properties = config;
      uiMarker.fillKeys = marker.properties;
      uiMarker.on('click', (e) => {
        if (this.eventBus) {
          this.eventBus.activeInfo = {
            name: e.target.properties?.name,
            layer: e.target.layer,
            type: e.target.type,
            options: e.target.properties,
            coordinate: e.coordinate
          };
          this.eventBus.pointLineChose();
        }
      });
      this.markers.push(uiMarker);
      uiMarker.addTo(this.map);
    });
    this.toggle(config.enable);
  }

  /**
   * @description 计算范围
   * @param {Array} markers markers
   */
  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(1).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  /**
   * @description 更新UIMarker样式
   * @param {string} key 更新key值
   * @param {*} val 更新value值
   */
  updateFtSymbol(key, val) {
    if (key === 'markerWidth') {
      this.markerWidth = val;
    }
    if (key === 'markerHeight') {
      this.markerHeight = val;
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.config(key, val);
        break;
      case 'collision':
        this.setCollision(val);
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'fitView':
        // this.fitView(this.lyr, val);
        break;
      case 'markerWidth':
      case 'markerHeight':
      case 'markerFile':
      case 'markerTextKey':
      case 'markerTextOffsetX':
      case 'markerTextOffsetY':
      case 'markerOffsetX':
      case 'markerOffsetY':
      case 'markerText':
        this.setContent(val);
        break;
      default:
        break;
    }
  }

  /**
   * @description 设置碰撞检测
   * @param {Boolean} val 更新value值
   */
  setCollision(val) {
    this.config('collision', val);
    if (!val) {
      this.toggle(true);
    }
  }

  /**
   * @description 设置图标样式
   * @param {object} val normalStyle配置
   */
  setContent(val) {
    const markeFile = this.setResUrl(val.markerFile);
    const {
      markerWidth,
      markerHeight,
      markerOffsetX,
      markerOffsetY,
      markerTextOffsetX,
      markerTextOffsetY,
      markerTextKey
    } = val;
    const { fontFamily, fontStyle, fontColor, globalAlpha, fontSize, fontWeight } = val.markerText;
    // const content = `<img src=${markeFile} style='width: ${markerWidth}px; height: ${markerHeight}px;'/>`;
    this.markers.forEach((marker) => {
      marker.setContent(`<div style="width: 150px; height: 150px; display: flex; justify-content: center; align-items: center">
          <div
             style='background: center / contain  url(${markeFile}) no-repeat;
             transform: translate(${-markerOffsetX}px, ${-markerOffsetY}px);
             width: ${markerWidth}px;
             height: ${markerHeight}px;
             position: relative;
             background-size: 100% 100%;'
            >
          </div>
          <span
               style="position: absolute;
               text-align: center;
               transform: translate(${-markerTextOffsetX}px, ${-markerTextOffsetY}px);
               font-size: ${fontSize};
               font-weight: ${fontWeight};
               color: ${fontColor};
               font-family: ${fontFamily};
               font-style: ${fontStyle};
               opacity: ${globalAlpha}"
            >
            ${marker.fillKeys[markerTextKey] ?? ''}
          </span>
         </div>`);
    });
  }

  /**
   * @description 设置图标options,可更新文档中所有支持的属性
   * @param {string} key key
   * @param {*} val value
   */
  config(key, val) {
    this.markers.forEach((marker) => {
      marker.config({ [key]: val });
    });
  }

  /**
   * @description 适配视图到图层的范围
   */
  fitExtent() {
    if (!this.extent) return;
    this.map.fitExtent(this.extent);
  }

  /**
   * @description 设置离地高度
   * @param {number} alt 高度值
   */
  setAltitude(alt) {
    this.markers.forEach((marker) => {
      marker.setAltitude(alt);
    });
  }

  /**
   * 切换图层的显示状态
   * @param {boolean} isBool - 是否显示图层，true 表示显示，false 表示隐藏。
   */
  toggle(isBool) {
    this.markers.forEach((marker) => {
      marker[isBool ? 'show' : 'hide']();
    });
  }

  /**
   * @description 销毁图层，移除图层并清理资源。
   */
  destroy() {
    for (let i = this.markers.length - 1; i >= 0; i -= 1) {
      this.markers[i].remove();
    }
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default UIPoint;
