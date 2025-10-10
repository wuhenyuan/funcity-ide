import {
  SphereGeometry,
  MeshStandardMaterial,
  TextureLoader,
  Mesh,
  RepeatWrapping,
  SRGBColorSpace,
  Color,
  CanvasTexture
} from 'three';

// 定义常量
const LEVEL5X = 32;
const LEVEL5Y = 16;

/**
 * 地球平面效果类
 * 处理pic和tile两种数据类型的地球平面
 */
export default class Plane {
  constructor(config) {
    this.config = { ...config };
    this.geometry = new SphereGeometry(150000, 64, 32);
    this.mesh = null;
    this.loader = null;
    this.canvas = document.createElement('canvas');
    this.readyCallbacks = [];
    // 初始化平面
    this.initPlane();
  }

  /**
   * 注册就绪回调
   * @param {Function} callback 回调函数
   */
  onReady(callback) {
    if (typeof callback !== 'function') return;
    // 如果mesh已经就绪，直接调用回调
    if (this.mesh) {
      callback(this.mesh);
      return;
    }
    // 否则，将回调添加到队列
    this.readyCallbacks.push(callback);
  }

  /**
   * 触发就绪回调
   */
  triggerReadyCallbacks() {
    if (!this.mesh) return;
    // 触发所有回调
    this.readyCallbacks.forEach((callback) => {
      try {
        callback(this.mesh);
      } catch (error) {
        console.error('Error in plane ready callback:', error);
      }
    });
    // 清空回调队列
    this.readyCallbacks = [];
  }

  /**
   * 初始化平面
   */
  initPlane() {
    const dataType = this.config.dataType || 'pic';
    if (dataType === 'pic') {
      this.initPic();
    } else if (dataType === 'tile') {
      this.initTile();
    }
  }

  /**
   * 初始化图片类型的平面
   */
  initPic() {
    const material = this.creatPicMat(this.config);
    this.mesh = new Mesh(this.geometry, material);
    this.mesh.material.needsUpdate = true;
    // 触发就绪回调
    this.triggerReadyCallbacks();
    return Promise.resolve();
  }

  /**
   * 初始化瓦片类型的平面
   */
  initTile() {
    return this.creatLevel4Mat(this.config).then((material) => {
      this.mesh = new Mesh(this.geometry, material);
      this.mesh.material.needsUpdate = true;
      // 触发就绪回调
      this.triggerReadyCallbacks();
    });
  }

  /**
   * 创建瓦片材质（对应原ftearth.js中的creatLevel4Mat）
   * @param {object} config 配置对象
   * @returns {Promise<MeshStandardMaterial>} 材质对象的Promise
   */
  creatLevel4Mat(config) {
    const effectConfig = config || this.config;
    return new Promise((reslove) => {
      this.drawCavans(effectConfig).then((url) => {
        const texture = this.getLoader().load(url);
        texture.colorSpace = SRGBColorSpace;
        texture.offset.x = 0.25;
        texture.wrapS = RepeatWrapping;
        const mat = new MeshStandardMaterial({
          map: texture,
          transparent: true
          // emissiveMap: texture
        });
        if (effectConfig.isaddNormal && this.normalTexture) {
          console.log(this.normalTexture);
          mat.normalMap = this.normalTexture;
        }
        reslove(mat);
      });
    });
  }

  /**
   * 创建图片材质
   * @param {object} config 配置对象
   * @returns {MeshStandardMaterial} 材质对象
   */
  creatPicMat(config) {
    if (!config.sourceUrl) {
      return new MeshStandardMaterial({
        color: new Color(0x1a2b3c),
        transparent: true
      });
    }

    // 如果有 canvasFilter，需要通过 canvas 处理图片
    if (config.canvasFilter) {
      return this.createFilteredPicMat(config);
    }

    const texture = this.getLoader().load(config.sourceUrl);
    texture.colorSpace = SRGBColorSpace;
    texture.offset.x = 0.25;
    texture.wrapS = RepeatWrapping;
    const mat = new MeshStandardMaterial({
      map: texture,
      transparent: true
      // emissiveMap: texture
    });

    if (config.isaddNormal && this.normalTexture) {
      mat.normalMap = this.normalTexture;
    }
    return mat;
  }

  /**
   * 创建带滤镜的图片材质
   * @param {object} config 配置对象
   * @returns {MeshStandardMaterial} 材质对象
   */
  createFilteredPicMat(config) {
    const mat = new MeshStandardMaterial({
      transparent: true
    });

    // 加载图片并应用滤镜
    const img = new Image();
    img.setAttribute('crossOrigin', 'anonymous');
    img.onload = () => {
      // 创建临时 canvas 应用滤镜
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = img.width;
      tempCanvas.height = img.height;
      const ctx = tempCanvas.getContext('2d');

      // 应用滤镜
      ctx.filter = config.canvasFilter || '';
      ctx.drawImage(img, 0, 0);

      // 从 canvas 创建纹理
      const texture = new CanvasTexture(tempCanvas);
      texture.colorSpace = SRGBColorSpace;
      texture.offset.x = 0.25;
      texture.wrapS = RepeatWrapping;
      texture.needsUpdate = true;

      mat.map = texture;
      mat.needsUpdate = true;

      if (config.isaddNormal && this.normalTexture) {
        mat.normalMap = this.normalTexture;
      }

      if (this.mesh) {
        this.mesh.material.needsUpdate = true;
      }
    };
    img.src = config.sourceUrl;

    return mat;
  }

  /**
   * 绘制瓦片画布
   * @param {object} config 配置对象
   * @returns {Promise<string>} 画布的数据URL
   */
  drawCavans(config) {
    const effectConfig = config || this.config;

    return new Promise((reslove) => {
      // 检查sourceUrl是否存在
      if (!effectConfig.texturl) {
        console.warn('No sourceUrl provided for tile earth');
        const curCanvas = this.canvas;
        curCanvas.width = 256 * LEVEL5X;
        curCanvas.height = 256 * LEVEL5Y;
        const ctx = curCanvas.getContext('2d');
        ctx.clearRect(0, 0, curCanvas.width, curCanvas.height);
        reslove(curCanvas.toDataURL('image/jpg', 1));
        return;
      }

      const tilePromiseList = [];
      for (let xindex = 0; xindex < LEVEL5X; xindex += 1) {
        for (let yindex = 0; yindex < LEVEL5Y; yindex += 1) {
          const url = effectConfig.texturl
            .replace('{x}', xindex)
            .replace('{y}', yindex)
            .replace('{z}', 5);
          const tileinfo = {
            width: 256,
            height: 256,
            url,
            xindex,
            yindex
          };
          tilePromiseList.push(Plane.loadTile(tileinfo));
        }
      }
      const curCanvas = this.canvas;
      curCanvas.width = 256 * LEVEL5X;
      curCanvas.height = 256 * LEVEL5Y;
      const filterString =
        effectConfig.canvasFilter ||
        'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)';
      Promise.all(tilePromiseList).then((res) => {
        const ctx = curCanvas.getContext('2d');
        ctx.globalAlpha = 1;
        ctx.filter = filterString || '';
        ctx.clearRect(0, 0, curCanvas.width, curCanvas.height);
        res.forEach((tile) => {
          ctx.drawImage(tile.img, tile.xindex * 256, tile.yindex * 256);
        });
        if (effectConfig.showText && effectConfig.texturl) {
          Plane.addText(4, effectConfig.texturl).then((textres) => {
            textres.forEach((texttile) => {
              ctx.drawImage(
                texttile.img,
                texttile.xindex * texttile.width,
                texttile.yindex * texttile.height
              );
            });
            reslove(curCanvas.toDataURL('image/jpg', 1));
          });
        } else {
          reslove(curCanvas.toDataURL('image/jpg', 1));
        }
      });
    });
  }

  /**
   * 添加文本
   * @param {number} level 级别
   * @param {string} texturl 文本URL
   * @returns {Promise} 加载完成的Promise
   */
  static addText(level, texturl) {
    return new Promise((reslove) => {
      const curlevelx = LEVEL5X / 2 ** (5 - level);
      const curlevely = LEVEL5Y / 2 ** (5 - level);
      const tilePromiseList = [];
      for (let xindex = 0; xindex < curlevelx; xindex += 1) {
        for (let yindex = 0; yindex < curlevely; yindex += 1) {
          const url = texturl.replace('{x}', xindex).replace('{y}', yindex).replace('{z}', level);
          const tileinfo = {
            width: 256,
            height: 256,
            zoom: level,
            url,
            xindex,
            yindex
          };
          tilePromiseList.push(Plane.loadTile(tileinfo));
        }
      }
      Promise.all(tilePromiseList).then((res) => {
        reslove(res);
      });
    });
  }

  /**
   * 加载瓦片
   * @param {object} tile 瓦片信息
   * @returns {Promise} 加载完成的Promise
   */
  static loadTile(tile) {
    return new Promise((reslove) => {
      const curimg = new Image();
      curimg.setAttribute('crossOrigin', 'anonymous');
      curimg.width = tile.width;
      curimg.height = tile.height;
      curimg.src = tile.url;
      curimg.onload = () => {
        reslove({ img: curimg, ...tile });
      };
      curimg.onerror = () => {
        // 创建一个空白图像作为替代
        const canvas = document.createElement('canvas');
        canvas.width = tile.width;
        canvas.height = tile.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#1a2b3c';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        reslove({ img: canvas, ...tile });
      };
    });
  }

  /**
   * 获取纹理加载器
   * @returns {TextureLoader} 纹理加载器
   */
  getLoader() {
    if (this.loader) {
      return this.loader;
    }
    this.loader = new TextureLoader();
    return this.loader;
  }

  /**
   * 设置法线纹理
   * @param {Texture} texture 法线纹理
   */
  setNormalTexture(texture) {
    this.normalTexture = texture;
    if (this.mesh && this.mesh.material && this.config.isaddNormal) {
      this.mesh.material.normalMap = texture;
      this.mesh.material.needsUpdate = true;
    }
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

      // 重新创建平面
      this.recreatePlane();
      return;
    }

    // 处理键值对形式的配置
    if (typeof key !== 'string') return;

    // 更新配置
    this.config[key] = value;

    // 重新创建平面
    this.recreatePlane();
  }

  /**
   * 保存mesh状态
   * @returns {object|null} mesh状态对象
   */
  saveMeshState() {
    if (!this.mesh) return null;

    return {
      position: this.mesh.position.clone(),
      rotation: this.mesh.rotation.clone(),
      scale: this.mesh.scale.clone(),
      parent: this.mesh.parent,
      renderOrder: this.mesh.renderOrder,
      visible: this.mesh.visible,
      castShadow: this.mesh.castShadow,
      receiveShadow: this.mesh.receiveShadow,
      frustumCulled: this.mesh.frustumCulled,
      matrixAutoUpdate: this.mesh.matrixAutoUpdate,
      userData: { ...this.mesh.userData }
    };
  }

  /**
   * 清理mesh资源
   */
  disposeMeshResources() {
    if (!this.mesh) return;

    const { material, geometry, parent } = this.mesh;

    // 从场景中移除
    if (parent) {
      parent.remove(this.mesh);
    }

    // 释放材质资源
    if (material) {
      if (material.map) material.map.dispose();
      if (material.normalMap) material.normalMap.dispose();
      material.dispose();
    }

    // 释放几何体资源
    if (geometry) {
      geometry.dispose();
    }

    this.mesh = null;
  }

  /**
   * 恢复mesh状态
   * @param {object} state mesh状态对象
   */
  restoreMeshState(state) {
    if (!this.mesh || !state) return;

    this.mesh.position.copy(state.position);
    this.mesh.rotation.copy(state.rotation);
    this.mesh.scale.copy(state.scale);
    this.mesh.renderOrder = state.renderOrder;
    this.mesh.visible = state.visible;
    this.mesh.castShadow = state.castShadow;
    this.mesh.receiveShadow = state.receiveShadow;
    this.mesh.frustumCulled = state.frustumCulled;
    this.mesh.matrixAutoUpdate = state.matrixAutoUpdate;
    this.mesh.userData = state.userData;

    // 添加到场景
    if (state.parent) {
      state.parent.add(this.mesh);
    }
  }

  /**
   * 重新创建平面
   */
  recreatePlane() {
    if (!this.mesh) {
      this.initPlane();
      return;
    }

    // 保存状态并清理资源
    const savedState = this.saveMeshState();
    this.disposeMeshResources();

    // 初始化新平面
    const dataType = this.config.dataType || 'pic';
    const initPromise = dataType === 'pic' ? this.initPic() : this.initTile();

    // 恢复状态
    initPromise.then(() => {
      this.restoreMeshState(savedState);
    });
  }
}
