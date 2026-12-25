varying vec3 facing;
varying float height;

void main() {
  vec4 point = modelViewMatrix * vec4(position, 1.0);
  facing = normalMatrix * normal;
  height = point.y - modelViewMatrix[3].y;
  gl_Position = projectionMatrix * point;
}