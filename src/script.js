import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Sizes
const sizes = {
  width: 800,
  height: 600,
}

const aspectRatio = sizes.width / sizes.height

// const cursor = {x: 0, y: 0}

// window.addEventListener('mousemove', (event) => {
//   cursor.x = event.clientX / 1200 - 0.5
//   cursor.y = event.clientY / 900 - 0.5
// })

// Scene
const scene = new THREE.Scene()

// Helpers
const axesHelper = new THREE.AxesHelper( 5 );
scene.add( axesHelper )

const gridHelperY = new THREE.GridHelper(30, 50);
gridHelperY.position.y = -3
gridHelperY.layers.set(1)
scene.add( gridHelperY )

const gridHelperX = new THREE.GridHelper(30, 50);
gridHelperX.position.x = -3
gridHelperX.rotation.x = Math.PI / 2
gridHelperX.rotation.z = Math.PI / 2
gridHelperX.layers.set(2)
scene.add( gridHelperX )

const gridHelperZ = new THREE.GridHelper(30, 50);
gridHelperZ.position.z = -3
gridHelperZ.rotation.x = Math.PI / 2
gridHelperZ.rotation.y = Math.PI / 2
gridHelperZ.layers.set(3)
scene.add( gridHelperZ )

// Object
const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
)
scene.add(mesh)

const cameras = []

// Camera
const ortoCameraY = new THREE.OrthographicCamera(-1 * aspectRatio, 1 * aspectRatio, -1, 1, 0.1, 100)
ortoCameraY.viewport = new THREE.Vector4(0, 300, 400, 300);
ortoCameraY.position.y = 5
ortoCameraY.lookAt(mesh.position)
ortoCameraY.updateMatrixWorld();
ortoCameraY.layers.enable(1)
cameras.push(ortoCameraY)

const ortoCameraX = new THREE.OrthographicCamera(-1 * aspectRatio, 1 * aspectRatio, -1, 1, 0.1, 100)
ortoCameraX.viewport = new THREE.Vector4(400, 300, 400, 300);
ortoCameraX.position.x = 5
ortoCameraX.lookAt(mesh.position)
ortoCameraX.updateMatrixWorld();
ortoCameraX.layers.enable(2)
cameras.push(ortoCameraX)

const ortoCameraZ = new THREE.OrthographicCamera(-1 * aspectRatio, 1 * aspectRatio, -1, 1, 0.1, 100)
ortoCameraZ.viewport = new THREE.Vector4(0, 0, 400, 300);
ortoCameraZ.position.z = 5
ortoCameraZ.lookAt(mesh.position)
ortoCameraZ.updateMatrixWorld();
ortoCameraZ.layers.enable(3)
cameras.push(ortoCameraZ)

const perspectiveCamera = new THREE.PerspectiveCamera(75, aspectRatio)
perspectiveCamera.viewport = new THREE.Vector4(400, 0, 400, 300);
perspectiveCamera.position.x = 2
perspectiveCamera.position.y = 2
perspectiveCamera.position.z = 2
perspectiveCamera.lookAt(mesh.position)
perspectiveCamera.updateMatrixWorld();
perspectiveCamera.layers.enable(1)
cameras.push(perspectiveCamera)

const camera = new THREE.ArrayCamera(cameras);
camera.layers.enable(1);
camera.layers.enable(2);
camera.layers.enable(3);
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
})
renderer.setSize(sizes.width, sizes.height)

// Controls
const controls = new OrbitControls(perspectiveCamera, canvas)
controls.enableDamping = true

// Animate
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Update perspective camera

  // perspectiveCamera.position.x = Math.cos(cursor.x * 2 * Math.PI) * 3
  // perspectiveCamera.position.z = Math.sin(cursor.x * 2 * Math.PI) * 3
  // perspectiveCamera.position.y = cursor.y * 5
  // perspectiveCamera.lookAt(mesh.position)
  // perspectiveCamera.updateMatrixWorld();

  // Update objects
  mesh.rotation.y = elapsedTime

  controls.update()

  // Render
  renderer.render(scene, camera)

  // Call tick again on the next frame
  window.requestAnimationFrame(tick)
}

tick()
