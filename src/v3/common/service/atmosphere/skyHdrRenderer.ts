import {
  WebGLRenderer,
  CubeCamera,
  HalfFloatType,
  BufferGeometry,
  Sphere,
  BufferAttribute,
  BoxGeometry,
  MeshBasicMaterial,
  RGBAFormat,
  Mesh,
  WebGLCubeRenderTarget
} from 'three';
import { renderer } from 'maptalks';
import { QuadGeometry } from '@takram/three-geospatial';
import { PrecomputedTextures, SkyMaterial } from '@takram/three-atmosphere';
import { AtmosphereTransientStates } from './stars';
import { Color } from 'three';


/**
 * SkyHdrRenderer 类负责渲染天空的高动态范围(HDR)环境贴图。
 * 它使用Three.js创建一个立方体渲染目标，用于捕捉天空材质在所有方向上的外观，
 * 以便后续用于光照计算或反射效果。
 */
export class SkyHdrRenderer {
    _skyMesh: Mesh
    _skyMaterial: SkyMaterial
    _cubeCamera: CubeCamera
    _rt: WebGLCubeRenderTarget

    needsUpdate: boolean = true;

    get texture() {
        return this._rt.texture
    }

    constructor() {
        this._rt = new WebGLCubeRenderTarget(64, {
            depthBuffer: false,
            type: HalfFloatType,
            format: RGBAFormat
        })
        this._skyMaterial = new SkyMaterial({ sun: false, ground: true, groundAlbedo: new Color(0.05, 0.05, 0.05) })
        this._skyMesh = new Mesh(new QuadGeometry(), this._skyMaterial)
        this._cubeCamera = new CubeCamera(0.1, 1000, this._rt)
        this._rt.texture.name = 'SkyHdrTexture'
    }

    allocateTexture(textures: PrecomputedTextures) {
        Object.assign(this._skyMaterial, textures)
    }

    update(renderer: WebGLRenderer, transientStates: AtmosphereTransientStates) {
        this._skyMaterial.sunDirection.copy(transientStates.sunDirection);
        this._skyMaterial.moonDirection.copy(transientStates.moonDirection);
        this._skyMaterial.worldToECEFMatrix.copy(transientStates.worldToECEFMatrix);
        this._cubeCamera.position.set(0, 0, 0)
        this._cubeCamera.update(renderer, this._skyMesh)
    }

    dispose() {
        this._rt.dispose()
        this._skyMaterial.dispose()
    }
} 