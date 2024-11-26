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
      opacity: 0.85
    });
    const geometry = new SphereGeometry(options.radius, 64, 64);
    const cloudMesh = new Mesh(geometry, material);
    cloudMesh.name = 'cloudMesh';
    return cloudMesh;
  }
}
