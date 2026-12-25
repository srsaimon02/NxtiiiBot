import * as THREE from 'three'
import vertexShader from './glow.vert?raw'
import fragmentShader from './glow.frag?raw'

export function createGlow() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader,
    fragmentShader,
  })
}