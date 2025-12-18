import { Entity } from '../../../core/entity';
import { classDB } from '../../../core/classDB';
import { setClassName } from '../../../core/classDB';
import {
  useMaptalks,
  useGroupLayer,
  useScene,
  useRenderer,
  useThreeLayer
} from '../../../core/plugins';
import { getClassnameByType, generateRandom } from '../../../utils/index';
import EarthAtmosphereLayer from './atmosphereLayer';
// import AtmosphereInner from './atmosphereInner';

export class Earth extends Entity {
  atomosphereconfig: any;
  atmosphere: any;
  constructor(atomosphere: any) {
    super();
    this.atomosphereconfig = atomosphere;
  }
  static {
    setClassName(this, getClassnameByType('earth', ''));
  }

  setDayAndTime(dayOfYear, timeBJ) {
    this.children.forEach((mesh) => {
      if (mesh.setDayAndTime) {
        mesh.setDayAndTime(dayOfYear, timeBJ, this.quaternion);
      }
    });
  }

  onInit(jsonData: any) {
    this.position.set(0, 0, -180000);
    setTimeout(() => {
      this.initAtmosphere();
    }, 10);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  onStart() {
    this.setDayAndTime(this.atomosphereconfig.dayOfYear, this.atomosphereconfig.timeOfDay);
  }

  initAtmosphere() {
    const classType = getClassnameByType('earthLayer', 'atmosphere_scatter');
    const curClass = classDB.get(classType);
    const layerInstance = new curClass();
    layerInstance._setInitData({ rightSideOptions: {}, layerType: 'earthLayer' });
    layerInstance.userData.id = '999999';
    this.atmosphere = layerInstance;
    this.add(layerInstance);
  }

  rotateTo(rotateinfo) {
    const { x, y } = rotateinfo;
    const container = useMaptalks().getContainer();
    const screenTrueHeight =
      2 *
      Math.tan((Math.PI / 180) * (useMaptalks().getFov() / 2)) *
      (useMaptalks().getFrustumAltitude() + 180000);
    const screenTrueWidth = (container.clientHeight / container.clientWidth) * screenTrueHeight;
    const rotateXdelta = (x * screenTrueHeight) / 150000;
    const rotateYdelta = (y * screenTrueWidth) / 150000;

    const formerroatate = this.rotation.clone();
    let rotateX = formerroatate.x + rotateYdelta;
    let rotateY = formerroatate.y + rotateXdelta;
    // 计算X轴
    if (formerroatate.x + y > Math.PI / 2) {
      rotateX = Math.PI / 2;
    } else if (formerroatate.x + y < -Math.PI / 2) {
      rotateX = -Math.PI / 2;
    }
    // 计算Y轴
    if (formerroatate.y + x > Math.PI) {
      rotateY = -2 * Math.PI + formerroatate.y + x;
    } else if (formerroatate.y + x < -Math.PI) {
      rotateY = 2 * Math.PI + formerroatate.y + x;
    }
    this.rotation.set(rotateX, rotateY, 0);
    if (this.atmosphere) {
      this.atmosphere.setEarthQuaternion(this.quaternion);
    }
    const cureuler = this.rotation;
    return { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  setRotate(rotate) {
    this.rotation.set(rotate[0], rotate[1], 0);
  }

  onTick(deltaTime: number) {}

  onDispose() {}

  onSave() {
    // return;
  }
}
