import * as THREE from 'three'
import './style.css'
import { createNxtiii } from './index'
import { createStage } from './stage'

const { renderer, scene, camera } = createStage()

const nxtiii = createNxtiii()
scene.add(nxtiii.object)

addEventListener('pointermove', (event) => {
  const height = 2 * camera.position.z * Math.tan(Math.PI / 12)
  const perPixel = height / innerHeight
  const x = (event.clientX - innerWidth / 2) * perPixel
  const y = (innerHeight / 2 - event.clientY) * perPixel

  nxtiii.mouseMoved(event.movementX)
  nxtiii.lookAt.set(x, y, 0)

  const { position } = nxtiii.object
  const distance = Math.hypot(x - position.x, y - position.y)
  if (distance > 2) nxtiii.flyTo.set(x - 1.4, y - 0.6, 0)
})

const raycaster = new THREE.Raycaster()
addEventListener('pointerdown', (event) => {
  const pointer = new THREE.Vector2(
    (event.clientX / innerWidth) * 2 - 1,
    1 - (event.clientY / innerHeight) * 2,
  )
  raycaster.setFromCamera(pointer, camera)
  if (raycaster.intersectObject(nxtiii.object).length > 0) nxtiii.poked()
})

let last = 0
renderer.setAnimationLoop((time) => {
  const seconds = Math.min((time - last) / 1000, 0.05)
  last = time

  nxtiii.update(seconds)
  renderer.render(scene, camera)
})
