/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-20 10:40:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-20 20:28:53
 * @FilePath: \funcity-ide\src\v3\common\service\atmosphere\system\AtmosphereContext.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Matrix4, Vector3, WebGLRenderer } from 'three';
import {
    getECIToECEFRotationMatrix,
    getMoonDirectionECI,
    getSunDirectionECI,
    PrecomputedTextures,
    PrecomputedTexturesGenerator
} from '@takram/three-atmosphere';
import { Ellipsoid, Geodetic, radians } from '@takram/three-geospatial';

export interface AtmosphereTransientStates {
    sunDirection: Vector3;
    moonDirection: Vector3;
    worldToECEFMatrix: Matrix4;
    inertialToECEFMatrix: Matrix4;
    overlay: any | null;
    shadow: any | null;
    shadowLength: any | null;
    lightingMask: any | null;

    cityOptions: any
    textures?: PrecomputedTextures
}

let geodetic: Geodetic;
let position: Vector3;
let east: Vector3 = new Vector3();
let north: Vector3 = new Vector3();
let up: Vector3 = new Vector3();

export class AtmosphereContextService {
    public transientStates: AtmosphereTransientStates;
    public referenceDate: Date;
    private epoch: number;
    private offset: number;
    private offsetPosition: Vector3;

    constructor(
        private longitude: number,
        private latitude: number,
        private height: number,
        private options: any
    ) {
        this.transientStates = {
            sunDirection: new Vector3(),
            moonDirection: new Vector3(),
            worldToECEFMatrix: new Matrix4(),
            inertialToECEFMatrix: new Matrix4(),
            overlay: null,
            shadow: null,
            shadowLength: null,
            lightingMask: null,

            cityOptions: options
        };

        this.epoch = Date.UTC(2025, 0, 1, 0, 0, 0, 0);
        this.offset = longitude / 15;
        this.referenceDate = new Date('2000-06-01T10:00:00Z');
        this.offsetPosition = new Vector3(-164500, -110000, 88500);

        geodetic = new Geodetic(radians(longitude), radians(latitude), height);
        position = geodetic.toECEF();
    }

    // 添加纹理初始化方法  
    initTextures(renderer: WebGLRenderer) {
        const generator = new PrecomputedTexturesGenerator(renderer);
        generator.update().catch((error) => {
            console.error(error);
        });
        const { textures } = generator;
        this.transientStates.textures = textures;
    }

    updateByDate(date: number | Date): void {
        getECIToECEFRotationMatrix(date, this.transientStates.inertialToECEFMatrix);
        getSunDirectionECI(date, this.transientStates.sunDirection)
            .applyMatrix4(this.transientStates.inertialToECEFMatrix);
        getMoonDirectionECI(date, this.transientStates.moonDirection)
            .applyMatrix4(this.transientStates.inertialToECEFMatrix);
    }

    updateWorldMatrix(): void {
        geodetic.set(
            radians(this.longitude),
            radians(this.latitude),
            this.height
        );
        geodetic.toECEF(position);

        Ellipsoid.WGS84.getEastNorthUpVectors(position, east, north, up);
        this.transientStates.worldToECEFMatrix
            .makeBasis(east, north, up)
            .setPosition(position.sub(this.offsetPosition));
    }

    convertYearDayHour(year: number, dayOfYear: number, timeOfDay: number): Date {
        return new Date(
            this.epoch + (Math.floor(dayOfYear) * 24 + timeOfDay - this.offset) * 3600000
        );
    }

    dateChange(dayOfYear: number, timeOfDay: number) {
        this.referenceDate = this.convertYearDayHour(
            2025,
            dayOfYear,
            timeOfDay
        );
    }
}