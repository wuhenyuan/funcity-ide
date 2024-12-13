import {
  SphereGeometry,
  Mesh,
  RepeatWrapping,
  TextureLoader,
  MeshLambertMaterial
} from '../../../lib/three144';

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
    cloudMesh.name = 'cloudMesh';
    return cloudMesh;
  }

  update(delta) {
    if (this.texture && this.cloud) {
      this.texture.offset.x += 0.00002 * this.cloud.rotateSpeed * delta;
    }
  }

  setOpacity(opacity) {
    if (this.cloud) {
      this.cloud.material.opacity = opacity * this.options.opacity;
    }
  }
}
