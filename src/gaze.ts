import * as THREE from 'three'

const DEPTH = 2
const SPEED = 10

export function createGaze(object: THREE.Object3D) {
  const target = new THREE.Vector3()

  function update(seconds: number) {
    const right = target.x - object.position.x
    const down = object.position.y - target.y

    const turn = Math.atan2(right, DEPTH)
    const nod = Math.atan2(down, DEPTH)

    object.rotation.y += (turn - object.rotation.y) * SPEED * seconds
    object.rotation.x += (nod - object.rotation.x) * SPEED * seconds
  }

  return { target, update }
}