import './style.css'
import { createStage } from './stage'
import { createNxtiii } from './nxtiii'
import { createFlight } from './flight'

const { renderer, scene, camera } = createStage()

const nxtiii = createNxtiii()
scene.add(nxtiii)

const flight = createFlight(nxtiii)

addEventListener('pointermove', (event) => {
  const height = 2 * camera.position.z * Math.tan(Math.PI / 12)
  const perPixel = height / innerHeight
  flight.target.x = (event.clientX - innerWidth / 2) * perPixel
  flight.target.y = (innerHeight / 2 - event.clientY) * perPixel
})

let last = 0
renderer.setAnimationLoop((time) => {
  const seconds = Math.min((time - last) / 1000, 0.05)
  last = time

  flight.update(seconds)
  renderer.render(scene, camera)
})
