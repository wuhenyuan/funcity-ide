/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-04-11 17:23:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-17 11:35:34
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\api\Bar.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE144 from '../../../lib/three144';

class Bar {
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

  remove() {
    this.viewer.threeLayer.removeMesh(this.entity);
  }
}

export default Bar;
