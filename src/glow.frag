uniform float time;
varying vec3 facing;
varying float height;

void main() {
  vec3 edge = vec3(0.05, 0.45, 1.0);
  vec3 middle = vec3(0.8, 0.97, 1.0);

  float centre = pow(normalize(facing).z, 2.0);
  float lines = 0.85 + 0.15 * sin(height * 150.0 + time * 4.0);

  gl_FragColor = vec4(mix(edge, middle, centre) * lines, 1.0);
}