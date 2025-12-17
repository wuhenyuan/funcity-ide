import * as THREE from 'three';

export function sunDirFromDayOfYearAndBJ(dayOfYear, timeBJ) {
  const realtime = (1 - timeBJ / 24) * 24;
  const tz = 8; // 北京时间 UTC+8
  const minutesBJ = (realtime % 24) * 60;

  // fractional year (rad)
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear + (minutesBJ - 720) / 1440);

  // 太阳赤纬（rad）——季节核心
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  // 时间方程（分钟）
  const eot =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  // 子太阳点经度（东经为正）
  const lonDeg = (720 - minutesBJ - eot + 60 * tz) / 4;
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const lat = decl;

  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    cosLat * Math.cos(lon),
    -Math.sin(lat),
    cosLat * Math.sin(lon)
  ).normalize();
}
