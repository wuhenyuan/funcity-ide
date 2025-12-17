import { sunDirFromDayOfYearAndBJ } from '../../utils/mathUtils';

export class EarthMaterial extends THREE.ShaderMaterial {
  constructor({
    dayMap,
    nightMap,
    dayOfYear = 180,
    timeBJ = 12.0,
    transition = 0.25, // 0.06~0.25，越大越柔
    nightBoost = 1.3, // 夜景增强
    invertSun = true // 如果昼夜反了，设 true
  }) {
    const sunDir = sunDirFromDayOfYearAndBJ(dayOfYear, timeBJ);
    if (invertSun) sunDir.multiplyScalar(-1);

    super({
      uniforms: {
        uDayMap: { value: dayMap },
        uNightMap: { value: nightMap },

        uSunDirObj: { value: sunDir }, // 在“地球局部空间”下的太阳方向（见注释）
        uTransition: { value: transition },
        uNightBoost: { value: nightBoost },

        // 可选：如果你要整体旋转贴图经度（让北京时间 12 点落在你想要的区域）
        uLonOffset: { value: Math.PI / 2 } // 弧度，默认0
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vObjNormal;

        void main() {
          vUv = uv;

          // 对球体：position 方向就是法线方向（最稳，不依赖 modelMatrix）
          vObjNormal = normalize(position);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;

        uniform sampler2D uDayMap;
        uniform sampler2D uNightMap;
        uniform vec3  uSunDirObj;
        uniform float uTransition;   // 白天↔暗面过渡宽度
        uniform float uNightBoost;
        uniform float uLonOffset;

        varying vec2 vUv;
        varying vec3 vObjNormal;

        // 经度偏移
        vec2 offsetLon(vec2 uv, float lonOffsetRad) {
        float uoff = lonOffsetRad / 6.283185307179586;
        return vec2(fract(uv.x + uoff), uv.y);
        }

        void main() {
        vec3 N = normalize(vObjNormal);
        vec3 L = normalize(uSunDirObj);

        float ndl = dot(N, L); // [-1,1]

        vec2 uv2 = offsetLon(vUv, uLonOffset);

        vec3 dayCol   = texture2D(uDayMap, uv2).rgb;
        vec3 nightTex = texture2D(uNightMap, uv2).rgb;

        /* --------------------------------
        * 1️⃣ 白天权重
        * -------------------------------- */
        float dayW = smoothstep(-uTransition, uTransition, ndl);

        /* --------------------------------
        * 2️⃣ 暗面纯黑（关键）
        * 在刚进入暗面时，灯是 0
        * -------------------------------- */
        float darkW = 1.0 - dayW; // 暗面强度

        /* --------------------------------
        * 3️⃣ 夜灯延迟出现（重点）
        * ndl < nightStart 才开始亮
        * ndl < nightFull  达到全亮
        * -------------------------------- */
        float nightStart = -0.01; // 进入暗面一段距离
        float nightFull  = -0.35; // 深夜

        float nightW = smoothstep(nightStart, nightFull, ndl);

        vec3 nightCol = nightTex * uNightBoost * nightW;

        /* --------------------------------
        * 4️⃣ 合成逻辑
        * 白天：day
        * 暗面初期：纯黑
        * 深夜：黑底 + 夜灯
        * -------------------------------- */
        vec3 col =
            dayCol * dayW +
            nightCol * darkW;

        gl_FragColor = vec4(col, 1.0);
        }

      `,
      transparent: false,
      depthWrite: true,
      depthTest: true
    });

    this._invertSun = invertSun;
    this.setDayAndTime(dayOfYear, timeBJ);
  }

  /**
   * 设置 dayOfYear(0..365) + 北京时间(0..24)
   */
  setDayAndTime(dayOfYear, timeBJ) {
    let d = dayOfYear % 365;
    if (d < 0) d += 365;

    let t = timeBJ % 24;
    if (t < 0) t += 24;

    const sunDir = sunDirFromDayOfYearAndBJ(d, t);
    if (this._invertSun) sunDir.multiplyScalar(-1);

    // 这里我们把太阳方向直接当作“地球局部空间”的方向用。
    // 前提：你不要在渲染里额外把地球 mesh 做大角度自转去驱动昼夜。
    // （昼夜由 setDayAndTime 控制；mesh 的 rotation 只用于摆姿态）
    this.uniforms.uSunDirObj.value.copy(sunDir);
  }

  /**
   * 如果你的贴图经度基准不同（比如正中间不是经度0），用它微调
   * @param {number} degrees 东经为正（例如 +180 / -90 等）
   */
  setLonOffsetDegrees(degrees) {
    this.uniforms.uLonOffset.value = THREE.MathUtils.degToRad(degrees);
  }

  setTransition(v) {
    this.uniforms.uTransition.value = v;
  }

  setNightBoost(v) {
    this.uniforms.uNightBoost.value = v;
  }

  /**
   * 昼夜如果反了，直接开关这个（不用改 shader）
   */
  setInvertSun(flag) {
    this._invertSun = !!flag;
  }
}
