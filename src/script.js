import * as THREE from 'three'
import GUI from 'lil-gui'

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Debug
const gui = new GUI()

/**
 * Textures
 */

const texttureLoader = new THREE.TextureLoader()
const doorColorTexture = texttureLoader.load('/textures/door/color.jpg')
const doorAlphaTexture = texttureLoader.load('/textures/door/alpha.jpg')
const doorAmbientOcclusionTexture = texttureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeightTexture = texttureLoader.load('/textures/door/height.jpg')
const doorNormalTexture = texttureLoader.load('/textures/door/normal.jpg')
const doorMetalnessTexture = texttureLoader.load('/textures/door/metalness.jpg')
const doorRoughnessTexture = texttureLoader.load('/textures/door/roughness.jpg')
const matcapTexture = texttureLoader.load('/textures/matcaps/8.png')
const gradientTexture = texttureLoader.load('/textures/gradients/3.jpg')


doorColorTexture.colorSpace = THREE.SRGBColorSpace
matcapTexture.colorSpace = THREE.SRGBColorSpace

/**
 * Objects
 */

// const material = new THREE.MeshBasicMaterial()
// const material = new THREE.MeshMatcapMaterial()
// material.matcap = matcapTexture

// const material = new THREE.MeshPhongMaterial()
// material.shininess = 100
// material.specular = new THREE.Color(0x1188ff)

// const material = new THREE.MeshStandardMaterial()
// material.metalness = 1
// material.roughness = 1
// material.transparent = true

// material.map = doorColorTexture

// material.aoMap = doorAmbientOcclusionTexture
// material.aoMapIntensity = 1

// material.displacementMap = doorHeightTexture
// material.displacementScale = 0.05

// material.metalnessMap = doorMetalnessTexture
// material.roughnessMap = doorRoughnessTexture

// material.normalMap = doorNormalTexture
// material.alphaMap = doorAlphaTexture

// gui.add(material, 'metalness').min(0).max(1).step(0.0001)
// gui.add(material, 'roughness').min(0).max(1).step(0.0001)

const material = new THREE.MeshPhysicalMaterial()
material.metalness = 1
material.roughness = 1
material.transparent = true

material.map = doorColorTexture

material.aoMap = doorAmbientOcclusionTexture
material.aoMapIntensity = 1

material.displacementMap = doorHeightTexture
material.displacementScale = 0.05

material.metalnessMap = doorMetalnessTexture
material.roughnessMap = doorRoughnessTexture

material.normalMap = doorNormalTexture
material.alphaMap = doorAlphaTexture

gui.add(material, 'metalness').min(0).max(1).step(0.0001)
gui.add(material, 'roughness').min(0).max(1).step(0.0001)

material.clearcoat = 0.1

gui.add(material, 'clearcoat').min(0).max(1).step(0.0001)

material.sheen = 1
material.sheenRoughness = 1
material.sheenColor.set(1, 1, 1)

gui.add(material, 'sheen').min(0).max(1).step(0.0001)
gui.add(material, 'sheenRoughness').min(0).max(1).step(0.0001)
gui.addColor(material, 'sheenColor')

material.iridescence = 1
material.iridescenceIOR = 1.5

gui.add(material, 'iridescence').min(0).max(1).step(0.0001)
gui.add(material, 'iridescenceIOR').min(0).max(1).step(0.0001)

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 64, 64),
    material
)

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1, 100),
    material
)

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 64, 128),
    material
)

sphere.position.x = -1.5
torus.position.x = 1.5

const point = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 1, 1),
    new THREE.MeshBasicMaterial({ wireframe: true, color: 0xff0000 })
)

point.position.x = 2
point.position.y = 3
point.position.z = 4

scene.add(sphere, plane, torus, point)

// const ambientLight = new THREE.AmbientLight(0xffffff, 1)
// scene.add(ambientLight)

const hdrLoader = new RGBELoader()
const envMap = await hdrLoader.loadAsync('/textures/environmentMap/2k.hdr')
envMap.mapping = THREE.EquirectangularReflectionMapping
scene.background = envMap
scene.environment = envMap

const pointLight = new THREE.PointLight(0x0ffffff, 30)
pointLight.position.x = 2
pointLight.position.y = 3
pointLight.position.z = 4
scene.add(pointLight)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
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
camera.position.y = 2
camera.position.z = 3
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Update objects
    sphere.rotation.y = 0.1 * elapsedTime
    plane.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime

    sphere.rotation.x = -0.15 * elapsedTime
    plane.rotation.x = -0.15 * elapsedTime
    torus.rotation.x = -0.15 * elapsedTime

    point.position.x = Math.cos(elapsedTime) * 5
    point.position.y = Math.cos(elapsedTime) * 3
    point.position.z = Math.sin(elapsedTime) * 5

    pointLight.position.x = Math.cos(elapsedTime) * 5
    pointLight.position.y = Math.sin(elapsedTime) * 3
    pointLight.position.z = Math.sin(elapsedTime) * 5

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
