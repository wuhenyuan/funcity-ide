import { SphereGeometry, Mesh, RepeatWrapping, TextureLoader, MeshLambertMaterial } from 'three';

export default class EarthCloud {
  constructor(options) {
    this.options = options;
    this.cloud = this.initCloud(options);
  }

  initCloud(options) {
    this.texture = new TextureLoader().load(options.cloudUrl);
    this.texture.wrapS = RepeatWrapping;
    this.texture.wrapT = RepeatWrapping;
    const material = new MeshLambertMaterial({
      map: this.texture,
      transparent: true,
      opacity: options.opacity,
      depthWrite: false
    });
    material.formerOpacity = 0.85;
    const geometry = new SphereGeometry(options.radius, 64, 64);
    const cloudMesh = new Mesh(geometry, material);
    cloudMesh.rotateSpeed = options.speed;
    cloudMesh.direction = options.direction;
    cloudMesh.name = 'cloudMesh';
    return cloudMesh;
  }

  update(delta) {
    if (this.texture && this.cloud) {
      const directionRad = (this.cloud.direction * Math.PI) / 180;
      const offsetX = Math.cos(directionRad) * 0.00002 * this.cloud.rotateSpeed * delta;
      const offsetY = Math.sin(directionRad) * 0.00002 * this.cloud.rotateSpeed * delta;
      this.texture.offset.x += offsetX;
      this.texture.offset.y += offsetY;
    }
  }

  setOpacity(opacity) {
    if (this.cloud) {
      this.cloud.material.opacity = opacity * this.options.opacity;
    }
  }

  setDirection(direction) {
    if (this.cloud) {
      this.cloud.direction = direction % 360;
    }
  }

  effectUpdate(key, value) {
    if (typeof key !== 'string') return;
    this.options[key] = value;
    this.applyPropertyUpdate(key, value);
  }

  applyPropertyUpdate(property, value) {
    if (!this.cloud) {
      return;
    }

    if (property === 'radius' || property === 'cloudUrl') {
      this.recreateCloud();
      return;
    }
    switch (property) {
      case 'opacity':
        if (this.cloud.material) {
          this.cloud.material.opacity = value;
        }
        break;
      case 'speed':
        this.cloud.rotateSpeed = value;
        break;
      case 'direction':
        this.setDirection(value);
        break;
      default:
        break;
    }
  }

  recreateCloud() {
    if (this.cloud) {
      const position = this.cloud.position.clone();
      const rotation = this.cloud.rotation.clone();
      const { parent } = this.cloud;
      if (parent) {
        parent.remove(this.cloud);
      }
      if (this.cloud.material) {
        this.cloud.material.dispose();
      }
      if (this.cloud.geometry) {
        this.cloud.geometry.dispose();
      }
      const newCloud = this.initCloud(this.options);
      newCloud.position.copy(position);
      newCloud.rotation.copy(rotation);
      if (parent) {
        parent.add(newCloud);
      }
      this.cloud = newCloud;
    }
  }
}
