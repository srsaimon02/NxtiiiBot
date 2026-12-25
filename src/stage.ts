import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function createStage() {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  document.body.append(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#f5f5f7')

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.set(0, 0, 8)

  const room = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04)
  scene.environment = room.texture
  scene.environmentIntensity = 0.6

  const sun = new THREE.DirectionalLight('#ffffff', 2.2)
  sun.position.set(-4, 9, 7)
  scene.add(sun)

  function resize() {
    renderer.setSize(innerWidth, innerHeight)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
  }
  addEventListener('resize', resize)
  resize()

  return { renderer, scene, camera }
}
