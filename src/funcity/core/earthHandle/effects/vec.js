import { SphereGeometry, TextureLoader, Mesh, LinearSRGBColorSpace } from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader';
import MaskMixStandardMaterial from '../maskMixStandardMaterial';
import earthPic from '../../../../assets/texture/earth1k.jpg';

/**
 * 矢量地球效果类
 * 处理海洋和陆地的分离渲染
 */
export default class Vec {
  constructor(config, viewer) {
    this.config = { ...config };
    this.viewer = viewer;
    this.geometry = new SphereGeometry(150000, 64, 32);
    this.mesh = null;
    this.loader = null;

    // 初始化矢量效果
    this.initVec();
  }

  /**
   * 初始化矢量效果
   */
  initVec() {
    const mat = this.creatVecMat(this.config);
    this.mesh = new Mesh(this.geometry, mat);
    const scale = (this.config.height + 150000) / 150000;
    this.mesh.scale.set(scale, scale, scale);
    this.mesh.material.needsUpdate = true;
  }

  /**
   * 创建矢量材质
   * @param {object} effconfig 配置对象
   * @returns {MaskMixStandardMaterial} 材质对象
   */
  creatVecMat(effconfig) {
    const maskTex = this.getLoader().load(earthPic); // 黑白
    maskTex.offset.x = 0.25;
    maskTex.colorSpace = LinearSRGBColorSpace;

    const blackTex = this.getLoader().load(effconfig.sea.url); // 黑侧
    const whiteTex = this.getLoader().load(effconfig.land.url); // 白侧
    // 如果有 sRGB 贴图，记得：
    // blackTex.encoding = THREE.sRGBEncoding;
    // whiteTex.encoding = THREE.sRGBEncoding;

    return new MaskMixStandardMaterial({
      maskMap: maskTex,
      maskChannel: 'r',
      threshold: 0.5,
      softness: 0.03,
      invert: false,

      blackMap: effconfig.sea.url ? blackTex : null, // 若不传则用 blackColor
      blackColor: effconfig.sea.color,
      blackOpacity: effconfig.sea.opacity,
      blackSRGB: true,

      whiteMap: effconfig.land.url ? whiteTex : null, // 若不传则用 whiteColor
      whiteColor: effconfig.land.color,
      whiteOpacity: effconfig.land.opacity,
      whiteSRGB: true,

      roughness: 0.7,
      metalness: 0.0, // 其它标准材质属性照常用
      transparent: true
    });
    // return new MeshStandardMaterial({
    //   map: maskTex,
    //   roughness: 0.7,
    //   metalness: 0.0 // 其它标准材质属性照常用
    // });

    // 运行时切换：颜色 / 贴图
    // mat.blackMap = null; // 改成只用颜色
    // mat.setBlackColor('#445566');
    // mat.whiteMap = whiteTex;
  }

  /**
   * 获取纹理加载器
   * @returns {TextureLoader} 纹理加载器
   */
  getLoader(type = 'img') {
    this.loader ??= new TextureLoader();

    if (!this.ktxloader) {
      this.ktxloader = new KTX2Loader()
        .setTranscoderPath('/path/to/basis/') // 包含 basis_transcoder*.wasm / .js
        .detectSupport(this.viewer.threeLayer.getThreeRenderer());
    }

    return type === 'img' ? this.loader : this.ktxloader;
  }

  /**
   * 设置透明度
   * @param {number} opacity 透明度值
   */
  setOpacity(opacity) {
    if (this.mesh && this.mesh.material) {
      this.mesh.material.opacity = opacity;
    }
  }

  /**
   * 更新效果
   * @param {string|object} key 属性名或配置对象
   * @param {any} value 属性值
   */
  effectUpdate(key, value) {
    // 处理对象形式的配置
    if (typeof key === 'object') {
      const config = key;
      if (!config) return;

      // 更新配置
      this.config = { ...this.config, ...config };

      // 重新创建矢量效果
      this.recreateVec();
      return;
    }

    // 处理键值对形式的配置
    if (typeof key !== 'string') return;

    // 更新配置
    this.config[key] = value;

    // 重新创建矢量效果
    this.recreateVec();
  }

  /**
   * 重新创建矢量效果
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  recreateVec() {
    if (this.mesh) {
      // 保存旧网格的位置、旋转和父节点
      const position = this.mesh.position.clone();
      const rotation = this.mesh.rotation.clone();
      const { parent } = this.mesh;

      // 从场景中移除旧网格
      if (parent) {
        parent.remove(this.mesh);
      }

      // 释放旧网格资源
      if (this.mesh.material) {
        // 释放材质中的纹理资源
        if (this.mesh.material.maskMap) {
          this.mesh.material.maskMap.dispose();
        }
        if (this.mesh.material.blackMap) {
          this.mesh.material.blackMap.dispose();
        }
        if (this.mesh.material.whiteMap) {
          this.mesh.material.whiteMap.dispose();
        }
        // 释放材质
        this.mesh.material.dispose();
      }
      if (this.mesh.geometry) {
        this.mesh.geometry.dispose();
      }

      // 初始化新矢量效果
      this.initVec();

      // 如果新网格已创建，恢复位置和旋转
      if (this.mesh) {
        this.mesh.position.copy(position);
        this.mesh.rotation.copy(rotation);

        // 将新网格添加到场景
        if (parent) {
          parent.add(this.mesh);
        }
      }
    } else {
      // 如果没有旧网格，直接初始化
      this.initVec();
    }
  }
}
