import './style.css'
import { createStage } from './stage'
import { createNxtiii } from './nxtiii'

const { renderer, scene, camera } = createStage()

const nxtiii = createNxtiii()
scene.add(nxtiii)

renderer.setAnimationLoop((time) => {
  nxtiii.position.y = Math.sin(time * 0.002) * 0.1
  nxtiii.rotation.y = Math.sin(time * 0.001) * 0.4
  renderer.render(scene, camera)
})
