import * as THREE from 'three'

const BLINK = 0.15

const moods = {
  normal: { shape: new THREE.CapsuleGeometry(0.08, 0.1, 8, 16), tilt: 0 },
  happy: { shape: new THREE.TorusGeometry(0.1, 0.04, 8, 24, Math.PI), tilt: 0 },
  annoyed: { shape: new THREE.CapsuleGeometry(0.05, 0.16, 8, 16), tilt: 1.1 },
  dizzy: { shape: new THREE.TorusGeometry(0.1, 0.035, 8, 24, 5), tilt: 0 },
  sleepy: { shape: new THREE.CapsuleGeometry(0.035, 0.16, 8, 16), tilt: Math.PI / 2 },
}

export type Mood = keyof typeof moods

export function createFace(eyes: THREE.Object3D) {
  const [left, right] = eyes.children as THREE.Mesh[]
  let mood: Mood = 'normal'
  let wait = 2

  function setMood(next: Mood) {
    mood = next
    const { shape, tilt } = moods[mood]
    left.geometry = shape
    right.geometry = shape
    left.rotation.z = tilt
    right.rotation.z = -tilt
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

  return { setMood, update }
}