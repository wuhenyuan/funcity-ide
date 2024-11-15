import { BaseObject } from 'maptalks.three';
import { Util } from 'maptalks-gl';
import * as THREE from '../lib/three144';
import { SPE } from '../lib/SPE';
import { setMinioUrl } from '../config';

class ParticleEmitter extends BaseObject {
  constructor(layer, options) {
    // eslint-disable-next-line no-param-reassign
    options = Util.extend({}, options, {
      layer
    });
    super();
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    this._createGroup();
    this.type = 'particleEmitter';

    this.create(options);
  }

  create(options) {
    const { alphaTest, texture, particlePosition, particleRotation } = options;
    this.stream = new SPE.Group({
      texture: {
        value: ParticleEmitter._createParticleTexture(texture)
      },
      blending: THREE.AdditiveBlending,
      transparent: true,
      hasPerspective: true,
      depthWrite: false,
      depthTest: true,
      alphaTest: alphaTest || 0
      // fog: true,
      // colorize: true,
      // hasPerspective: true,
      // scale: 500,
    });

    this.createEmitter(options);

    // 添加发射器到粒子系统
    this.stream.addEmitter(this.streamEmitter);
    const coord = this.options.layer.coordinateToVector3(particlePosition);
    const alt = this.options.layer.altitudeToVector3(particlePosition[2], particlePosition[2]);

    this.stream.mesh.frustumCulled = false;
    this.getObject3d().add(this.stream.mesh);
    this.getObject3d().position.set(coord.x, coord.y, alt.x);
    this.getObject3d().rotation.set(
      ...(particleRotation.map((v) => THREE.MathUtils.degToRad(v)) || [0, 0, 0])
    );
  }

  createEmitter(options) {
    const {
      type,
      radius,
      radiusScale,
      particleCount,
      maxAge,
      position,
      positionSpread,
      velocity,
      velocitySpread,
      acceleration,
      accelerationSpread,
      wiggle,
      drag,
      color,
      opacity,
      size,
      textureAngle,
      direction
    } = options;
    const emitterOptions = {
      type: SPE.distributions[type],
      // isStatic: true,
      // duration: 0,
      maxAge: {
        value: maxAge
      },
      velocity: {
        value: new THREE.Vector3(...velocity),
        spread: new THREE.Vector3(...velocitySpread)
        // distribution: SPE.distributions.BOX
        // randomize: true
      },
      acceleration: {
        value: new THREE.Vector3(...acceleration),
        spread: new THREE.Vector3(...accelerationSpread)
        // randomize: true
      },
      wiggle: {
        value: wiggle,
        spread: 1
      },
      size: {
        value: Array.isArray(size) ? [...size] : size
        // spread: [...size]
      },
      angle: {
        value: textureAngle || 0
        // spread: [0.2, 0.2]
      },
      // rotation: {
      //     axis: new THREE.Vector3(0, 0, 1),
      //     angle: 10,
      //     // angleSpread: 1,
      //     center: new THREE.Vector3(0, 0, 2),
      //     static: true
      // },
      color: {
        value: ParticleEmitter.getColor(color)
      },
      opacity: {
        value: opacity.map((v) => parseFloat(v))
      },
      particleCount,
      drag: {
        value: drag || 0
      },
      direction: direction !== undefined ? direction : 1
    };
    switch (type) {
      case 'BOX':
        emitterOptions.position = {
          value: new THREE.Vector3(...position),
          spread: new THREE.Vector3(...positionSpread)
          // spreadClamp: new THREE.Vector3(1, 0, 0.2),
        };
        break;
      case 'DISC':
        emitterOptions.position = {
          radius,
          spread: new THREE.Vector3(...positionSpread)
        };
        break;
      case 'SPHERE':
        emitterOptions.position = {
          radius,
          radiusScale: new THREE.Vector3(...radiusScale)
        };
        break;
      default:
        break;
    }
    this.streamEmitter = new SPE.Emitter(emitterOptions);
  }

  static _createParticleTexture(texture) {
    if (!texture) return null;
    return new THREE.TextureLoader().load(
      setMinioUrl(texture, window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl)
    );
  }

  setZoom(type, value) {
    this.options[type] = value;
    this.options.layer.map.fire('zoomend');
  }

  update(key, value) {
    let val = value[key];
    if (typeof val === 'object') {
      val = JSON.parse(JSON.stringify(val));
    }
    switch (key) {
      case 'minZoom':
      case 'maxZoom':
        this.setZoom(key, value);
        break;
      case 'particleCount':
      case 'type':
      case 'maxAge':
        this.getObject3d().remove(this.stream.mesh);
        this.dispose();
        this.create(value);
        break;
      case 'positionSpread':
        this.streamEmitter.position.spread = new THREE.Vector3(...val);
        break;
      case 'size':
      case 'opacity':
        this.streamEmitter[key].value = val;
        break;
      case 'radius':
        this.streamEmitter.position.radius = val;
        break;
      case 'velocity':
      case 'acceleration':
        this.streamEmitter[key].value = new THREE.Vector3(...val);
        break;
      case 'texture':
        this.stream.mesh.material.uniforms.tex.value = ParticleEmitter._createParticleTexture(val);
        break;
      case 'velocitySpread':
        this.streamEmitter.velocity.spread = new THREE.Vector3(...val);
        break;
      case 'color':
        this.streamEmitter.color.value = ParticleEmitter.getColor(value);
        break;
      case 'particlePosition':
        this.setPosition(val);
        break;
      case 'particleRotation':
        this.setRotation(val);
        break;
      // case 'maxAge':
      //   this.streamEmitter.maxAge.value = value;
      //   this.streamEmitter.maxAge = this.streamEmitter.maxAge; // 触发更新
      //   break;
      default:
        break;
    }
  }

  static getColor(color) {
    // return Object.keys(color)
    //   .sort((a, b) => {
    //     return parseFloat(a) - parseFloat(b);
    //   })
    return color.map((c) => new THREE.Color(c));
  }

  setPosition(particlePosition) {
    const coord = this.options.layer.coordinateToVector3(particlePosition);
    const alt = this.options.layer.altitudeToVector3(particlePosition[2], particlePosition[2]);
    this.getObject3d().position.set(coord.x, coord.y, alt.x);
  }

  setRotation(rotation) {
    if (!Array.isArray(rotation)) return;
    this.getObject3d().rotation.set(...rotation.map((v) => THREE.MathUtils.degToRad(v)));
  }

  _animation() {
    const deltaTime = 1 / 60;
    // 更新水流
    this.stream.tick(deltaTime);
  }

  dispose() {
    this.stream.dispose();
  }
}

export default ParticleEmitter;
