import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { createGlow } from './glow'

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
  const glow = createGlow()
  const leftEye = new THREE.Mesh(eyeShape, glow)
  const rightEye = new THREE.Mesh(eyeShape, glow)
  leftEye.position.x = -0.22
  rightEye.position.x = 0.22

  const eyes = new THREE.Group()
  eyes.add(leftEye, rightEye)
  eyes.position.set(0, 0.05, 0.64)

  const antenna = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.4),
    new THREE.MeshStandardMaterial({ color: '#94a8bc' }),
  )
  antenna.position.y = 0.8

  const red = new THREE.MeshStandardMaterial({ color: '#e8192c', roughness: 0.3 })
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), red)
  lamp.position.y = 1.05

  const finShape = new THREE.Shape()
  finShape.moveTo(0, 0.07)
  finShape.lineTo(0.36, 0.3)
  finShape.lineTo(0.3, -0.18)
  finShape.lineTo(0, -0.24)
  const finGeometry = new THREE.ExtrudeGeometry(finShape, { depth: 0.2, bevelSize: 0.02, bevelThickness: 0.02 })
  finGeometry.translate(0, 0, -0.1)

  const rightFin = new THREE.Mesh(finGeometry, red)
  rightFin.position.x = 0.72
  const leftFin = new THREE.Mesh(finGeometry, red)
  leftFin.position.x = -0.72
  leftFin.rotation.y = Math.PI


  const thruster = new THREE.Mesh(
    new RoundedBoxGeometry(0.5, 0.2, 0.5, 4, 0.07),
    new THREE.MeshStandardMaterial({ color: '#0f8fe8', roughness: 0.3 }),
  )
  thruster.position.y = -0.7

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.17, 0.5, 24),
    new THREE.MeshBasicMaterial({ color: '#8fd3ff', transparent: true, opacity: 0.75 }),
  )
  flame.position.y = -1.03
  flame.rotation.x = Math.PI



  nxtiii.add(
    body, screen, eyes,
    antenna, lamp, leftFin, rightFin,
    thruster, flame,
  )
  return { nxtiii, eyes, glow }}
