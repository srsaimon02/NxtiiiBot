import * as THREE from 'three'

const BLINK = 0.15

export function createFace(eyes: THREE.Object3D) {
  let wait = 2

  function update(seconds: number) {
    wait -= seconds
    if (wait < -BLINK) wait = 1 + Math.random() * 4

    const closed = wait < 0 ? Math.sin((-wait / BLINK) * Math.PI) : 0
    eyes.scale.y = 1 - closed * 0.9
  }

  return { update }
}