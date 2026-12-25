import type { Mood } from './face'

export function createBrain(setMood: (mood: Mood) => void) {
  let still = 1
  let hold = 0
  let swings = 0
  let direction = 0

  function feel(mood: Mood, seconds: number) {
    setMood(mood)
    hold = seconds
  }

  function mouseMoved(distance: number) {
    still = 0
    if (Math.abs(distance) < 5) return

    if (Math.sign(distance) !== direction) swings += 1
    direction = Math.sign(distance)

    if (swings > 6) {
      swings = 0
      feel('dizzy', 2)
    }
  }

  function poked() {
    feel('annoyed', 1.5)
  }

  function update(seconds: number) {
    still += seconds
    hold -= seconds
    swings = Math.max(0, swings - 3 * seconds)

    if (hold > 0) return
    if (still > 8) setMood('sleepy')
    else if (still > 0.5) setMood('normal')
    else setMood('happy')
  }

  return { feel, mouseMoved, poked, update }
}
