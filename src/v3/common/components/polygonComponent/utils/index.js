/**
 * 根据经纬度 bbox + polygon/多polygon 生成 mask 贴图：
 * - polygon 区域：白色
 * - 其他区域：黑色
 * - polygon 坐标在 bbox 外时，自然画不到画布上 = 全黑
 *
 * @param {number[]} bbox [minLng, minLat, maxLng, maxLat]
 * @param {Array<[number, number]>|Array<Array<[number, number]>>} polygons
 * @param {number} width  画布宽度（像素）
 * @param {number} height 画布高度（像素）
 * @returns {HTMLCanvasElement}
 */
export default function createLngLatPolygonMaskCanvas(bbox, polygons, width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 默认全黑背景
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, width, height);

  // polygons 非法 / 为空 → 直接全黑
  if (!Array.isArray(polygons) || polygons.length === 0) {
    return canvas;
  }

  // 统一成多 polygon 结构：
  // 如果传的是单个 polygon: [[lng,lat], ...]
  // 则 normalizedPolys = [ [[lng,lat], ...] ]
  const normalizedPolys = Array.isArray(polygons[0][0]) ? polygons : [polygons];

  // 过滤掉点数 < 3 的非法 polygon
  const validPolys = normalizedPolys.filter((poly) => Array.isArray(poly) && poly.length >= 3);

  if (validPolys.length === 0) {
    return canvas;
  }

  const [minLng, minLat, maxLng, maxLat] = bbox;
  const bboxWidth = maxLng - minLng;
  const bboxHeight = maxLat - minLat;

  if (bboxWidth <= 0 || bboxHeight <= 0) {
    // bbox 非法
    return canvas;
  }

  // 经纬度 -> 画布坐标
  // x: 经度线性映射到 [0, width]
  // y: 为了让北边在上方，用 maxLat - lat 做反转
  const scaleX = width / bboxWidth;
  const scaleY = height / bboxHeight;

  const lngLatToCanvas = (lng, lat) => ({
    x: (lng - minLng) * scaleX,
    y: (maxLat - lat) * scaleY
  });

  // 画所有 polygon：白色填充
  ctx.fillStyle = 'white';

  validPolys.forEach((poly) => {
    const first = lngLatToCanvas(poly[0][0], poly[0][1]);

    ctx.beginPath();
    ctx.moveTo(first.x, first.y);

    poly.slice(1).forEach(([lng, lat]) => {
      const p = lngLatToCanvas(lng, lat);
      ctx.lineTo(p.x, p.y);
    });

    ctx.closePath();
    ctx.fill();
  });

  return canvas;
}
