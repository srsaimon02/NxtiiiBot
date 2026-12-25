import * as THREE from 'three'

const PULL = 30
const DRAG = 8

export function createFlight(object: THREE.Object3D) {
  const target = new THREE.Vector3()
  const velocity = new THREE.Vector3()

  function update(seconds: number) {
    velocity.x += (target.x - object.position.x) * PULL * seconds
    velocity.y += (target.y - object.position.y) * PULL * seconds
    velocity.z += (target.z - object.position.z) * PULL * seconds
    velocity.multiplyScalar(1 - DRAG * seconds)

    object.position.addScaledVector(velocity, seconds)
    object.rotation.z = -velocity.x * 0.08
  }

  return { target, velocity, update }
}
