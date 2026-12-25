import * as THREE from 'three'
import './style.css'
import { createStage } from './stage'
import { createNxtiii } from './nxtiii'
import { createFlight } from './flight'
import { createGaze } from './gaze'
import { createFace } from './face'
import { createBrain } from './brain'

const { renderer, scene, camera } = createStage()

const { nxtiii, eyes, mouth, glow } = createNxtiii()
scene.add(nxtiii)

const flight = createFlight(nxtiii)
const gaze = createGaze(nxtiii)
const face = createFace(eyes, mouth)
const brain = createBrain(face.setMood)

addEventListener('pointermove', (event) => {
  const height = 2 * camera.position.z * Math.tan(Math.PI / 12)
  const perPixel = height / innerHeight
  const x = (event.clientX - innerWidth / 2) * perPixel
  const y = (innerHeight / 2 - event.clientY) * perPixel

  brain.mouseMoved(event.movementX)
  gaze.target.set(x, y, 0)

  const distance = Math.hypot(x - nxtiii.position.x, y - nxtiii.position.y)
  if (distance > 2) flight.target.set(x - 1.4, y - 0.6, 0)
})

const raycaster = new THREE.Raycaster()
addEventListener('pointerdown', (event) => {
  const pointer = new THREE.Vector2(
    (event.clientX / innerWidth) * 2 - 1,
    1 - (event.clientY / innerHeight) * 2,
  )
  raycaster.setFromCamera(pointer, camera)
  if (raycaster.intersectObject(nxtiii).length > 0) brain.poked()
})

let last = 0
renderer.setAnimationLoop((time) => {
  const seconds = Math.min((time - last) / 1000, 0.05)
  last = time

  brain.update(seconds)
  flight.update(seconds)
  gaze.update(seconds)
  face.update(seconds)
  glow.uniforms.uTime.value = time / 1000
  renderer.render(scene, camera)
})