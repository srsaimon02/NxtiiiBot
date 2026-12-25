import './style.css'
import { createStage } from './stage'
import { createNxtiii } from './nxtiii'
import { createFlight } from './flight'
import { createGaze } from './gaze'
import { createFace, type Mood } from './face'

const { renderer, scene, camera } = createStage()

const{nxtiii, eyes} = createNxtiii()
scene.add(nxtiii)

const flight = createFlight(nxtiii)
const gaze = createGaze(nxtiii)
const face = createFace(eyes)

addEventListener('pointermove', (event) => {
  const height = 2 * camera.position.z * Math.tan(Math.PI / 12)
  const perPixel = height / innerHeight
  const x = (event.clientX - innerWidth / 2) * perPixel
  const y = (innerHeight / 2 - event.clientY) * perPixel

  gaze.target.set(x, y, 0)
  flight.target.set(x - 1.4, y - 0.6, 0)
})

const keys: Record<string, Mood> = {
  1: 'normal',
  2: 'happy',
  3: 'annoyed',
  4: 'dizzy',
  5: 'sleepy',
}
addEventListener('keydown', (event) => {
  if (keys[event.key]) face.setMood(keys[event.key])
})

let last = 0
renderer.setAnimationLoop((time) => {
  const seconds = Math.min((time - last) / 1000, 0.05)
  last = time

  flight.update(seconds)
  gaze.update(seconds)
  face.update(seconds)
  renderer.render(scene, camera)
})