import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import GUI from 'lil-gui'


/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const loadingManager = new THREE.LoadingManager()
const textureLoader = new THREE.TextureLoader(loadingManager)
const colorTexture = textureLoader.load('/textures/door/color.jpg')

// const alphaTexture = textureLoader.load('/textures/door/alpha.jpg')
// const ambientOcclusionTexture = textureLoader.load('/textures/door/ambientOcclusion.jpg')
// const heightTexture = textureLoader.load('/textures/door/height.jpg')
// const metalnessTexture = textureLoader.load('/textures/door/metalness.jpg')
// const normalTexture = textureLoader.load('/textures/door/normal.jpg')
// const roughnessTexture = textureLoader.load('/textures/door/roughness.jpg')

colorTexture.colorSpace = THREE.SRGBColorSpace

/**
 * Object
 */
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ map: colorTexture })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}

window.addEventListener('resize', () => {
  // Update sizes
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  // Update camera
  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  // Update renderer
  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 1
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Debug
 */
const gui = new GUI()
const debugObject = {
  img: '/textures/door/color.jpg'
}

const setColorTexture = (img) => {
  const colorTexture = textureLoader.load(img)
  colorTexture.colorSpace = THREE.SRGBColorSpace
  console.log(colorTexture)

  material.map = colorTexture
  mesh.material.needsUpdate = true
}

const textureTweak = gui.addFolder('Texture')

textureTweak.add(debugObject, 'img', {
  Door: '/textures/door/color.jpg',
  'Checkboard 8x8': '/textures/checkerboard-8x8.png',
  'Checkboard 1024x1024': '/textures/checkerboard-1024x1024.png',
  Minecraft: '/textures/minecraft.png',
}).name('Image').onChange(setColorTexture)

textureTweak.add(material.map.repeat, 'x', 1, 5).name('Repeat X')
textureTweak.add(material.map.repeat, 'y', 1, 5).name('Repeat Y')

// textureTweak.add(material.map.rotation, 'x', 0, 2 * Math.PI).name('Rotate X')
// textureTweak.add(material.map.rotation, 'y', 0, 2 * Math.PI).name('Rotate Y')

const wrapTypes = {
  Repeat: THREE.RepeatWrapping,
  Mirrored: THREE.MirroredRepeatWrapping
}

textureTweak.add(material.map, 'wrapS', wrapTypes).name('Wrap X').onChange((mode) => {
  material.map.needsUpdate = true
})
textureTweak.add(material.map, 'wrapT', wrapTypes).name('Wrap Y').onChange((mode) => {
  material.map.needsUpdate = true
})


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Update controls
  controls.update()

  // Render
  renderer.render(scene, camera)

  // Call tick again on the next frame
  window.requestAnimationFrame(tick)
}

tick()
