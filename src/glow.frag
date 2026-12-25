uniform float uTime;
varying vec3 vNormal;
varying float vHeight;

void main() {
  vec3 edge = vec3(0.05, 0.45, 1.0);
  vec3 middle = vec3(0.8, 0.97, 1.0);

  float centre = pow(normalize(vNormal).z, 2.0);
  float lines = 0.85 + 0.15 * sin(vHeight * 150.0 + uTime * 4.0);

  gl_FragColor = vec4(mix(edge, middle, centre) * lines, 1.0);
}
