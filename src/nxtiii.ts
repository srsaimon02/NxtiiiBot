import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export function createNxtiii() {
  const nxtiii = new THREE.Group()

  const body = new THREE.Mesh(
    new RoundedBoxGeometry(1.5, 1.3, 1.2, 8, 0.4),
    new THREE.MeshStandardMaterial({ color: '#0a1f3d', roughness: 0.3 }),
  )

  const screen = new THREE.Mesh(
    new RoundedBoxGeometry(1.1, 0.75, 0.1, 8, 0.05),
    new THREE.MeshStandardMaterial({ color: '#071628', roughness: 0.1 }),
  )
  screen.position.set(0, 0.05, 0.58)

  const eyeShape = new THREE.CapsuleGeometry(0.08, 0.1, 8, 16)
  const glow = new THREE.MeshBasicMaterial({ color: '#8fd3ff' })
  const leftEye = new THREE.Mesh(eyeShape, glow)
  const rightEye = new THREE.Mesh(eyeShape, glow)
  leftEye.position.set(-0.22, 0.05, 0.6)
  rightEye.position.set(0.22, 0.05, 0.6)

  nxtiii.add(body, screen, leftEye, rightEye)
  return nxtiii
}
