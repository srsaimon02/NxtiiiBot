import * as THREE from 'three'

export function createStage() {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  document.body.append(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#f5f5f7')

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.set(0, 0, 8)

  const sun = new THREE.DirectionalLight('#ffffff', 3)
  sun.position.set(-3, 5, 6)
  scene.add(sun, new THREE.AmbientLight('#ffffff', 1.5))

  function resize() {
    renderer.setSize(innerWidth, innerHeight)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
  }
  addEventListener('resize', resize)
  resize()

  return { renderer, scene, camera }
}
