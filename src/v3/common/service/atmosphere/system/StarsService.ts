/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-20 11:31:12
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-20 14:38:31
 * @FilePath: \funcity-ide\src\v3\common\service\atmosphere\system\StarService.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Camera, Scene, Texture } from 'three';  
import { PrecomputedTextures } from '@takram/three-atmosphere';  
import Stars from '../stars'; // 您的自定义 Stars 类  
import type { AtmosphereTransientStates } from './AtmosphereContext';  

import starsBin from '@/assets/atmosphere/stars.bin';
  
export class StarsService {  
  public stars: Stars;  
  
  constructor(  
    private scene: Scene,  
    private camera: Camera,  
    private transientStates: AtmosphereTransientStates,  
    ellipsoid: any,  
    correctAltitude: boolean  
  ) {  
    const texturesDict = transientStates.textures;  
      
    this.stars = new Stars({  
      data: starsBin,  
      pointSize: 1,  
      intensity: 10,  
      background: true,  
      atmosphereContext: {  
        texturesDict,  
        ellipsoid,  
        correctAltitude,  
        transientStates: {  
          sunDirection: this.transientStates.sunDirection,  
          moonDirection: this.transientStates.moonDirection,  
          worldToECEFMatrix: this.transientStates.worldToECEFMatrix,  
          inertialToECEFMatrix: this.transientStates.inertialToECEFMatrix  
        }  
      }  
    });  
      
    this.stars.frustumCulled = false;  
    this.scene.add(this.stars);  
  }  
  
  update(): void {  
    if (this.stars && this.stars.geometry) {  
      this.stars.update(this.camera);  
    }  
  }  
  
  dispose(): void {  
    if (this.stars) {  
      this.scene.remove(this.stars);  
      this.stars.geometry?.dispose();  
      this.stars.material?.dispose();  
    }  
  }  
}