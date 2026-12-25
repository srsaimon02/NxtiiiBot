import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { createGlow } from './glow'

function paint(color: string, roughness = 0.3) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 })
}

function createScreen() {
  const x = 0.34
  const y = 0.155
  const corner = 0.23

  const shape = new THREE.Shape()
  shape.absarc(x, y, corner, 0, Math.PI / 2)
  shape.absarc(-x, y, corner, Math.PI / 2, Math.PI)
  shape.absarc(-x, -y, corner, Math.PI, Math.PI * 1.5)
  shape.absarc(x, -y, corner, Math.PI * 1.5, Math.PI * 2)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 24,
  })
  return new THREE.Mesh(geometry, paint('#071628', 0.12))
}

function createFinLayer(points: number[][], depth: number, color: string) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  })
  geometry.translate(0, 0, -depth / 2)
  return new THREE.Mesh(geometry, paint(color))
}

function createFin() {
  const fin = new THREE.Group()
  fin.add(
    createFinLayer([[0, 0.07], [0.37, 0.3], [0.31, -0.18], [0, -0.24]], 0.2, '#e8192c'),
    createFinLayer([[0, -0.01], [0.26, 0.1], [0.23, -0.13], [0, -0.16]], 0.34, '#c41525'),
  )
  return fin
}

export function createParts() {
  const nxtiii = new THREE.Group()

  const body = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.3, 1.2, 8, 0.4), paint('#0a1f3d'))

  const screen = createScreen()
  screen.position.set(0, 0.05, 0.57)

  const glow = createGlow()
  const leftEye = new THREE.Mesh(undefined, glow)
  const rightEye = new THREE.Mesh(undefined, glow)
  leftEye.position.x = -0.22
  rightEye.position.x = 0.22

  const eyes = new THREE.Group()
  eyes.add(leftEye, rightEye)
  eyes.position.set(0, 0.12, 0.64)

  const mouth = new THREE.Mesh(undefined, glow)
  mouth.position.set(0, -0.14, 0.64)

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.4), paint('#94a8bc'))
  antenna.position.y = 0.8

  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), paint('#e8192c'))
  lamp.position.y = 1.05

  const rightFin = createFin()
  rightFin.position.x = 0.72
  const leftFin = createFin()
  leftFin.position.x = -0.72
  leftFin.rotation.y = Math.PI

  const thruster = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.2, 0.5, 4, 0.07), paint('#0f8fe8'))
  thruster.position.y = -0.7

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.17, 0.5, 24),
    new THREE.MeshBasicMaterial({ color: '#8fd3ff', transparent: true, opacity: 0.75 }),
  )
  flame.position.y = -1.03
  flame.rotation.x = Math.PI

  nxtiii.add(
    body, screen, eyes, mouth,
    antenna, lamp, leftFin, rightFin,
    thruster, flame,
  )
  return { nxtiii, eyes, mouth, flame, glow }
}
