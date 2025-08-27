import * as THREE from 'three'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Axes Helper
const axesHelper = new THREE.AxesHelper(5)
scene.add(axesHelper)

// Object
const geometry = new THREE.SphereGeometry(0.3)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
mesh.position.y = 10
scene.add(mesh)

// Sizes
const sizes = {
  width: 800,
  height: 600,
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)

const rad45 = Math.PI * 0.25
camera.position.z = Math.cos(rad45) * 10
camera.position.x = Math.sin(rad45) * 10
camera.position.y = 4

camera.lookAt(new THREE.Vector3(0, 4, 0))
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
})
renderer.setSize(sizes.width, sizes.height)

// Clock
const clock = new THREE.Clock()

const startPosition = 10
const endPosition = 0.15
const path = startPosition - endPosition

const tick = () => {
  // 1s loop duration
  const normalizedTime = (clock.getElapsedTime() % 1) / 1

  // Update objecs
  const easyIn = normalizedTime * normalizedTime
  const easyInOut = normalizedTime * normalizedTime * (3 - 2 * normalizedTime)

  const bouncing = -2 * normalizedTime * normalizedTime * (normalizedTime - 1)
  mesh.position.y = mix(endPosition, startPosition, bouncing)

  // Render
  renderer.render(scene, camera)

  window.requestAnimationFrame(tick)
}

const mix = (min, max, x) => min * (1 - x) + max * x

tick()
