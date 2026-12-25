varying vec3 vNormal;
varying float vHeight;

void main() {
  vec4 point = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalMatrix * normal;
  vHeight = point.y - modelViewMatrix[3].y;
  gl_Position = projectionMatrix * point;
}
