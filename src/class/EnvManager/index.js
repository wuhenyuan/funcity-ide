/* eslint-disable no-param-reassign */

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
      console.log('temp', temp);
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
              this.map.setLights({
                directional: {
                  direction: this.map.options.lights.directional.direction,
                  color: this.map.options.lights.directional.color
                }
              });
              return true;
            }
          }
        ),
        color: new Proxy(temp.color, {
          get: (target, property) => target[property],
          set: (target, property, value) => {
            target[property] = value;
            this.map.options.lights.directional.color = target;
            this.map.setLights({
              directional: {
                direction: this.map.options.lights.directional.direction,
                color: this.map.options.lights.directional.color
              }
            });
            return true;
          }
        })
      };
    }
  }

  // 有向光
  setLightDirction(dirction = [0, 0, 0]) {
    if (dirction instanceof Array && dirction.length === 3)
      this.map.options.lights.directional.dirction = dirction;
  }

  setX(val) {
    this.map.options.lights.directional.dirction[0] = val;
  }

  setY(val) {
    this.map.options.lights.directional.dirction[1] = val;
  }

  setZ(val) {
    this.map.options.lights.directional.dirction[2] = val;
  }

  // TODO 阴影

  // TODO 环境光

  // TODO 天空盒
}
