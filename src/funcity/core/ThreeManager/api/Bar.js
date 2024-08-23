/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-04-11 17:23:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-17 11:35:34
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\api\Bar.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE144 from '../../../lib/three144';

/**
 * Bar 类，用于在地图上渲染 3D 柱状体。
 */

class Bar {
  /**
   * 构造函数，初始化 3D 柱状体。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Array} options.coordinate - 柱状体的坐标，格式为 [longitude, latitude, altitude]。
   * @param {string} options.color - 柱状体的颜色。
   * @param {number} options.height - 柱状体的高度。
   * @param {number} [options.radius=1000] - 柱状体的半径，默认值为 1000。
   * @param {string} [options.topColor='#fff'] - 柱状体顶部的颜色，默认值为白色。
   * @param {string} [options.bottomColor='#fff'] - 柱状体底部的颜色，默认值为白色。
   * @param {number} [options.radialSegments=20] - 柱状体的径向分段数，默认值为 20。
   * @param {Object} viewer - Viewer 对象，包含地图实例和 Three.js 层。
   */
  constructor(options, viewer) {
    this.options = options;
    this.viewer = viewer;
    this.initEntity();
  }

  initEntity() {
    const { coordinate, color, height, radius, topColor, bottomColor, radialSegments } =
      this.options;
    if (!coordinate && !Array.isArray(coordinate)) throw new Error('数据格式不对');

    const material = new THREE144.MeshLambertMaterial({ color, transparent: true });
    this.material = material;
    // const highlightmaterial = new THREE144.MeshLambertMaterial({
    //   color: 'red',
    //   transparent: true
    // });

    this.entity = this.viewer.threeLayer.toBar(
      coordinate,
      {
        height,
        radius: radius || 1000,
        topColor: topColor || '#fff',
        bottomColor: bottomColor || '#fff',
        radialSegments: radialSegments || 20,
        asynchronous: true
      },
      material
    );

    // // event test
    // ['click', 'mouseout', 'mouseover', 'mousedown', 'mouseup', 'dblclick', 'contextmenu'].forEach(
    //   function (eventType) {
    //     entity.on(eventType, function (e) {
    //       if (e.type === 'mouseout') {
    //         this.setSymbol(material);
    //       }
    //       if (e.type === 'mouseover') {
    //         this.setSymbol(highlightmaterial);
    //       }
    //     });
    //   }
    // );

    this.viewer.threeLayer.addMesh(this.entity);
  }

  /**
   * 移除 3D 柱状体实体。
   */
  remove() {
    this.viewer.threeLayer.removeMesh(this.entity);
  }
}

export default Bar;
