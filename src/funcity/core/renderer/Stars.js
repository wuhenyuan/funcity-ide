/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-09-03 11:06:26
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-09-03 15:33:58
 * @FilePath: \funcity-ide\src\funcity\core\renderer\Stars.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from 'three';
import { ArrayBufferLoader } from '@takram/three-geospatial';
import {
  DEFAULT_STARS_DATA_URL,
  SKY_RENDER_ORDER,
  StarsGeometry,
  StarsMaterial,
  starsMaterialParametersDefaults
} from '@takram/three-atmosphere';

class Stars extends THREE.Points {
  constructor({
    data = DEFAULT_STARS_DATA_URL,
    pointSize,
    intensity,
    background,
    atmosphereContext, // 传入 AtmosphereContext 的数据（textures, transientStates 等）
    ...others
  } = {}) {
    super();

    this.geometry = new THREE.BufferGeometry(); // 先占位
    this.material = new StarsMaterial();

    // 合并参数
    this.atmosphereParameters = {
      ...starsMaterialParametersDefaults,
      ...(atmosphereContext?.textures || {}),
      ...(atmosphereContext || {}),
      pointSize,
      intensity,
      background,
      ...others
    };
    this.material.setValues(this.atmosphereParameters);
    this.material.depthTest = true;
    this.material.depthWrite = false;

    this.frustumCulled = false;
    this.renderOrder = SKY_RENDER_ORDER + 1;

    this._transientStates = atmosphereContext?.transientStates ?? null;

    // 异步加载数据
    if (typeof data === 'string') {
      const loader = new ArrayBufferLoader();
      loader
        .loadAsync(data)
        .then((arrayBuffer) => {
          this.setStarsGeometry(arrayBuffer);
        })
        .catch(console.error);
    } else {
      this.setStarsGeometry(data);
    }
  }

  setStarsGeometry(data) {
    if (!data) return;
    if (this.geometry) this.geometry.dispose();
    this.geometry = new StarsGeometry(data);
  }

  update(camera) {
    // 相当于 useFrame
    if (this._transientStates && camera.isPerspectiveCamera) {
      this.material.sunDirection.copy(this._transientStates.sunDirection);
      this.setRotationFromMatrix(this._transientStates.inertialToECEFMatrix);
      this.material.worldToECEFMatrix.copy(this._transientStates.worldToECEFMatrix);
    }
  }

  dispose() {
    if (this.geometry) this.geometry.dispose();
    if (this.material) this.material.dispose();
  }
}

export default Stars;
