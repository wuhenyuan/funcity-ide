/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
import { normalizeRGB } from '@/utils/util';

const DIRECTION = {
  x: 0,
  y: 1,
  z: 2
};
export default class EnvManager {
  constructor(map) {
    if (!map) {
      return undefined;
    }
    this.map = map;
    this.dirctionLight = undefined;
    this.ambientLight = undefined;

    this.init();
  }

  init() {
    if (this.map.options.lights && this.map.options.lights?.directional) {
      const temp = this.map.options.lights.directional;
      this.dirctionLight = {
        direction: new Proxy(
          {
            x: temp.direction[0],
            y: temp.direction[1],
            z: temp.direction[2]
          },
          {
            get: (target, property) => target[property],
            set: (target, property, value) => {
              target[property] = value;
              this.map.options.lights.directional.direction[DIRECTION[property]] = value;
              this.updateDirLight();
              return true;
            }
          }
        ),
        color: new Proxy(temp.color, {
          get: (target, property) => target[property],
          set: (target, property, value) => {
            target[property] = value;
            this.updateDirLight(undefined, target);
            return true;
          }
        })
      };
    }
  }

  // 有向光
  updateDirLight(dirction, color) {
    if (dirction) this.map.options.lights.directional.direction = dirction;
    if (color) this.map.options.lights.directional.color = color;
    this.map.setLights({
      directional: {
        direction: this.map.options.lights.directional.direction,
        color: this.map.options.lights.directional.color
      }
    });
  }

  updateColor(arr) {
    const cache = normalizeRGB(...arr);
    console.log('cache', cache);
    cache.forEach((item, index) => {
      if (this.dirctionLight.color[index] !== undefined) {
        this.dirctionLight.color[index] = item;
      }
    });
  }

  setLightDirction(dirction = [0, 0, 0]) {
    this.dirctionLight.direction.x = dirction[0];
    this.dirctionLight.direction.y = dirction[1];
    this.dirctionLight.direction.z = dirction[2];
  }

  setX(val) {
    this.dirctionLight.direction.x = val;
  }

  setY(val) {
    this.dirctionLight.direction.y = val;
  }

  setZ(val) {
    this.dirctionLight.direction.z = val;
  }

  // TODO 阴影

  // TODO 环境光

  // TODO 天空盒
}
