import { createBrain } from './brain'
import { createFace } from './face'
import { createFlight } from './flight'
import { createGaze } from './gaze'
import { createParts } from './nxtiii'

export type { Mood } from './face'
export type Nxtiii = ReturnType<typeof createNxtiii>

export function createNxtiii() {
  const { nxtiii, eyes, mouth, flame, glow } = createParts()
  const flight = createFlight(nxtiii)
  const gaze = createGaze(nxtiii)
  const face = createFace(eyes, mouth)
  const brain = createBrain(face.setMood)

  function update(seconds: number) {
    brain.update(seconds)
    flight.update(seconds)
    gaze.update(seconds)
    face.update(seconds)
    glow.uniforms.uTime.value += seconds
  }

  return {
    object: nxtiii,
    flame,
    flyTo: flight.target,
    velocity: flight.velocity,
    lookAt: gaze.target,
    feel: brain.feel,
    mouseMoved: brain.mouseMoved,
    poked: brain.poked,
    update,
  }
}
