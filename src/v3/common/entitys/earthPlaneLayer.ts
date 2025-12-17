import { Coordinate } from 'maptalks-gl';
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import {
  useMaptalks,
  useGroupLayer,
  useScene,
  useRenderer,
  useThreeLayer
} from '../../core/plugins';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { getClassnameByType, generateRandom } from '../../utils/index';
import { GltfRes } from '../../core/resource/definitions/gltfRes.ts';
import { GeoPositionComponent } from '../components/GeoPositionComponent';
import { Resource } from './../../core/resource/resource';
import { EarthMaterial } from '../material/earthMaterial.js';
import {
  Mesh,
  Group,
  SphereGeometry,
  Texture,
  RepeatWrapping,
  SRGBColorSpace,
  MeshStandardMaterial,
  Color,
  CanvasTexture,
  MeshLambertMaterial
} from 'three';
import { TextureRes } from '../../core/resource/definitions/textureRes.js';
import normalpic from '../../../assets/texture/earthnormal.jpg';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';

// 定义常量
const LEVEL5X = 32;
const LEVEL5Y = 16;

export class EarthPlaneLayer extends Entity {
  public jsonData!: any;
  texture: Texture;
  normalTexture: Texture;
  mesh: Mesh | Group;
  canvas: HTMLCanvasElement;
  loadingTracker: LoadingTrackerService;
  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }
  static {
    setClassName(this, getClassnameByType('earthLayer', 'plane'));
  }

  setDayAndTime(dayOfYear, timeBJ) {
    if (!this.mesh || !this.mesh.material.setDayAndTime) return;
    this.mesh.material.setDayAndTime(dayOfYear, timeBJ);
  }

  // ---------- 新增 Getter / Setter：是否添加 Normal ----------
  get isaddNormal() {
    return this.jsonData?.rightSideOptions?.isaddNormal;
  }

  set isaddNormal(val: boolean) {
    if (!this.mesh) return;
    this.jsonData.rightSideOptions.isaddNormal = val;

    if (val && this.normalTexture) {
      (this.mesh.material as any).normalMap = this.normalTexture;
    } else {
      (this.mesh.material as any).normalMap = null;
    }

    (this.mesh.material as any).needsUpdate = true;
  }

  // ---------- 新增 Getter / Setter：更换贴图 URL ----------
  get addressUrl() {
    return this.jsonData?.rightSideOptions?.url;
  }

  set addressUrl(newUrl: string) {
    if (!newUrl) return;

    this.jsonData.rightSideOptions.url = newUrl;

    // 重新加载贴图
    resourceLoader
      .load(newUrl, TextureRes)
      .instance()
      .then((texture) => {
        texture.colorSpace = SRGBColorSpace;
        texture.offset.x = 0.25;
        texture.wrapS = RepeatWrapping;

        const mat = this.mesh.material as any;
        mat.map = texture;

        // 如果需要 normalMap，则自动恢复 normal
        if (this.jsonData.rightSideOptions.isaddNormal && this.normalTexture) {
          mat.normalMap = this.normalTexture;
        }

        mat.needsUpdate = true;
      });
  }

  async onInit(jsonData: any) {
    this.jsonData = jsonData;
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);
    const { rightSideOptions } = jsonData;
    await this._addPlane(rightSideOptions);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addPlane(rightSideOptions: any) {
    this.normalTexture = await resourceLoader.load(normalpic, TextureRes).instance();
    this.canvas = document.createElement('canvas');
    const material = await this.creatPicMat(rightSideOptions);
    const geometry = new SphereGeometry(150000, 64, 64);
    const mesh = new Mesh(geometry, material);
    this.add(mesh);
    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
    this.mesh = mesh;
  }

  async creatPicMat(rightSideOptions) {
    if (!rightSideOptions.url) {
      return new MeshStandardMaterial({
        color: new Color(0x1a2b3c),
        transparent: true
      });
    }

    // 如果有 canvasFilter，需要通过 canvas 处理图片
    // if (rightSideOptions.canvasFilter) {
    //   const mat = new MeshStandardMaterial({
    //     transparent: true
    //   });

    //   // 加载图片并应用滤镜
    //   const img = new Image();
    //   img.setAttribute('crossOrigin', 'anonymous');
    //   img.onload = () => {
    //     // 创建临时 canvas 应用滤镜
    //     const tempCanvas = document.createElement('canvas');
    //     tempCanvas.width = img.width;
    //     tempCanvas.height = img.height;
    //     const ctx = tempCanvas.getContext('2d');

    //     // 应用滤镜
    //     if (ctx) {
    //       ctx.filter = rightSideOptions.canvasFilter || '';
    //       ctx.drawImage(img, 0, 0);
    //     }

    //     // 从 canvas 创建纹理
    //     const texture = new CanvasTexture(tempCanvas);
    //     texture.colorSpace = SRGBColorSpace;
    //     texture.offset.x = 0.25;
    //     texture.wrapS = RepeatWrapping;
    //     texture.needsUpdate = true;

    //     mat.map = texture;
    //     mat.needsUpdate = true;

    //     if (rightSideOptions.isaddNormal && this.normalTexture) {
    //       mat.normalMap = this.normalTexture;
    //     }
    //   };
    //   img.src = rightSideOptions.url;

    //   return mat;
    // }

    const dayMap = await resourceLoader.load(rightSideOptions.url, TextureRes).instance();
    dayMap.colorSpace = SRGBColorSpace;
    // dayMap.offset.x = 0.25;
    dayMap.wrapS = RepeatWrapping;
    const nightMap = await resourceLoader
      .load('/src/assets/texture/earthnight.jpg', TextureRes)
      .instance();
    nightMap.colorSpace = SRGBColorSpace;
    // nightMap.offset.x = 0.25;
    nightMap.wrapS = RepeatWrapping;
    const mat = new EarthMaterial({
      dayMap,
      nightMap,
      dayOfYear: 15, // 冬季
      timeBJ: 12.0
    });

    if (rightSideOptions.isaddNormal && this.normalTexture) {
      mat.normalMap = this.normalTexture;
    }
    return mat;
  }

  async creatLevel4Mat(rightSideOptions: any) {
    const texurl = await this.drawCavans(rightSideOptions);
    const texture = await resourceLoader.load(texurl, TextureRes).instance();
    texture.colorSpace = SRGBColorSpace;
    texture.offset.x = 0.25;
    texture.wrapS = RepeatWrapping;
    const mat = new MeshStandardMaterial({
      map: texture,
      transparent: true
      // emissiveMap: texture
    });
    if (rightSideOptions.isaddNormal && this.normalTexture) {
      console.log(this.normalTexture);
      mat.normalMap = this.normalTexture;
    }
    return mat;
  }

  drawCavans(rightSideOptions) {
    const effectConfig = rightSideOptions;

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
          const url = effectConfig.url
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
          tilePromiseList.push(EarthPlaneLayer.loadTile(tileinfo));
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
        // if (effectConfig.showText && effectConfig.texturl) {
        //   Plane.addText(4, effectConfig.texturl).then((textres) => {
        //     textres.forEach((texttile) => {
        //       ctx.drawImage(
        //         texttile.img,
        //         texttile.xindex * texttile.width,
        //         texttile.yindex * texttile.height
        //       );
        //     });
        //     reslove(curCanvas.toDataURL('image/jpg', 1));
        //   });
        // } else {
        reslove(curCanvas.toDataURL('image/jpg', 1));
        // }
      });
    });
  }

  static loadTile(tile: any): Promise<any> {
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
        if (ctx) {
          ctx.fillStyle = '#1a2b3c';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        reslove({ img: canvas, ...tile });
      };
    });
  }

  onStart() {}

  onTick(deltaTime: number) {}

  onDispose() {
    this.remove(this.mesh);
  }

  onSave() {
    // return;
  }
}
