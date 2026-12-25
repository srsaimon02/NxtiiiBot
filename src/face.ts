import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const BLINK = 0.15

function pill(radius: number, length: number) {
  return new THREE.CapsuleGeometry(radius, length, 8, 16)
}

function arch(radius: number, thickness: number, angle: number) {
  const curve = new THREE.TorusGeometry(radius, thickness, 12, 32, angle)
  const start = new THREE.SphereGeometry(thickness, 12, 12)
  const end = start.clone()
  start.translate(radius, 0, 0)
  end.translate(radius * Math.cos(angle), radius * Math.sin(angle), 0)

  const shape = mergeGeometries([curve, start, end])
  return shape.rotateZ((Math.PI - angle) / 2).center()
}

const FLAT = Math.PI / 2
const FLIPPED = Math.PI

const moods = {
  normal: { eye: pill(0.085, 0.09), tilt: 0, mouth: arch(0.1, 0.02, 2.1), turn: FLIPPED },
  happy: { eye: arch(0.09, 0.03, Math.PI), tilt: 0, mouth: arch(0.13, 0.02, 2.5), turn: FLIPPED },
  annoyed: { eye: pill(0.05, 0.16), tilt: 1.1, mouth: arch(0.09, 0.02, 2), turn: 0 },
  dizzy: { eye: arch(0.09, 0.028, 5), tilt: 0, mouth: arch(0.05, 0.02, Math.PI * 2), turn: 0 },
  sleepy: { eye: pill(0.035, 0.16), tilt: FLAT, mouth: pill(0.02, 0.04), turn: FLAT },
}

export type Mood = keyof typeof moods

export function createFace(eyes: THREE.Object3D, mouth: THREE.Mesh) {
  const [left, right] = eyes.children as THREE.Mesh[]
  let mood: Mood = 'normal'
  let wait = 2

  function setMood(next: Mood) {
    mood = next
    const look = moods[mood]
    left.geometry = look.eye
    right.geometry = look.eye
    left.rotation.z = look.tilt
    right.rotation.z = -look.tilt
    mouth.geometry = look.mouth
    mouth.rotation.z = look.turn
  }

  function update(seconds: number) {
    wait -= seconds
    if (wait < -BLINK) wait = 1 + Math.random() * 4

    const closed = wait < 0 ? Math.sin((-wait / BLINK) * Math.PI) : 0
    eyes.scale.y = 1 - closed * 0.9

    if (mood === 'dizzy') {
      left.rotation.z += 8 * seconds
      right.rotation.z += 8 * seconds
    }
  }

  setMood('normal')
  return { setMood, update }
}
