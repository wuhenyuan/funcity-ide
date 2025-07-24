uniform vec3 p0;
uniform vec3 p1;
uniform vec3 p2;
uniform vec3 p3;

varying vec3 vWorldPosition;

bool inTriangle(vec2 p, vec2 a, vec2 b, vec2 c) {
  vec2 v0 = c - a;
  vec2 v1 = b - a;
  vec2 v2 = p - a;

  float dot00 = dot(v0, v0);
  float dot01 = dot(v0, v1);
  float dot02 = dot(v0, v2);
  float dot11 = dot(v1, v1);
  float dot12 = dot(v1, v2);

  float invDenom = 1.0 / (dot00 * dot11 - dot01 * dot01);
  float u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  float v = (dot00 * dot12 - dot01 * dot02) * invDenom;

  return (u >= 0.0) && (v >= 0.0) && (u + v <= 1.0);
}

void main() {
  vec2 pt = vWorldPosition.xy;
  vec2 a = p0.xy;
  vec2 b = p1.xy;
  vec2 c = p2.xy;
  vec2 d = p3.xy;

  bool inside = inTriangle(pt, a, b, c) || inTriangle(pt, a, c, d);

  if (!inside) discard;

  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); // 红色
}
