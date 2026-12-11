'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Color, Group, MathUtils, Mesh, MeshPhysicalMaterial, PMREMGenerator } from 'three'
import { createSerumGeometry, createStudioReflection } from './serum-geometry'

export type SerumMotion = { hero: number; story: number; x: number; y: number }
type SceneProps = { motion: RefObject<SerumMotion>; compact: boolean; onReady: (ready: boolean) => void }
type GraphicsAvailability = { onUnavailable: () => void }

function Sculpture({ motion, compact, onReady, onUnavailable }: SceneProps & GraphicsAvailability) {
  const sculpture = useRef<Group>(null)
  const surface = useRef<Mesh>(null)
  const material = useRef<MeshPhysicalMaterial>(null)
  const particles = useRef<Group>(null)
  const painted = useRef(false)
  const slowFrames = useRef(0)
  const severelySlow = useRef(0)
  const lowQuality = useRef(false)
  const getState = useThree(state => state.get)
  const geometry = useMemo(() => createSerumGeometry(compact), [compact])
  const color = useMemo(() => ({ pearl: new Color('#e1d6f9'), orchid: new Color('#c880e3') }), [])

  useEffect(() => {
    const { gl, scene, setDpr } = getState()
    const context = gl.getContext()
    const debug = context.getExtension('WEBGL_debug_renderer_info')
    const renderer = debug ? String(context.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : ''
    if (/swiftshader|llvmpipe|software rasterizer/i.test(renderer)) {
      lowQuality.current = true
      setDpr(compact ? .76 : .60)
    }
    const reflection = createStudioReflection(compact || lowQuality.current)
    const generator = new PMREMGenerator(gl)
    const environment = generator.fromEquirectangular(reflection)
    scene.environment = environment.texture
    scene.environmentIntensity = 1.07
    const canvas = gl.domElement
    const lost = () => onUnavailable()
    canvas.addEventListener('webglcontextlost', lost)
    return () => {
      painted.current = false
      canvas.removeEventListener('webglcontextlost', lost)
      scene.environment = null
      environment.dispose()
      generator.dispose()
      reflection.dispose()
    }
  }, [compact, getState, onUnavailable])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame(({ clock, gl, viewport, setDpr }, delta) => {
    const group = sculpture.current
    const mesh = surface.current
    const pearl = material.current
    if (!group || !mesh || !pearl || gl.getContext().isContextLost()) return
    const time = clock.elapsedTime
    const position = motion.current
    const narrative = position.story
    const dt = Math.min(delta, .045)
    if (painted.current && !lowQuality.current) {
      slowFrames.current = Math.max(0, slowFrames.current + (delta > .042 ? 1 : -2))
      if (slowFrames.current >= 12) {
        lowQuality.current = true
        setDpr(compact ? .76 : .67)
      }
    } else if (painted.current) {
      severelySlow.current = Math.max(0, severelySlow.current + (delta > .115 ? 1 : -2))
      if (severelySlow.current === 9) { onUnavailable(); return }
    }
    const damp = (from: number, to: number) => painted.current ? MathUtils.damp(from, to, 4.6, dt) : to
    const spread = MathUtils.smoothstep(narrative, .06, .94)
    const storyBlend = MathUtils.smoothstep(position.hero, .25, 1)
    const heroX = viewport.width * (compact ? .18 : .181)
    const storyX = viewport.width * (compact ? .11 : .223)
    const heroY = compact ? -viewport.height * .015 : .10
    const storyY = compact ? .60 : .15
    group.position.x = damp(group.position.x, MathUtils.lerp(heroX, storyX - spread * .44, storyBlend) + position.x * .16)
    group.position.y = damp(group.position.y, MathUtils.lerp(heroY, storyY, storyBlend) + Math.sin(time * .92) * .075 - position.y * .12)
    group.rotation.x = damp(group.rotation.x, -.14 + spread * .90 + position.y * .22)
    group.rotation.y = damp(group.rotation.y, -.28 + spread * 1.63 + position.x * .40 + Math.sin(time * .64) * .085)
    group.rotation.z = damp(group.rotation.z, -.42 + spread * .66 + Math.sin(time * .52) * .064)
    const availableScale = compact ? Math.min(viewport.width * .205, .74) : Math.min(viewport.width * .123, viewport.height * .183, 1.02)
    group.scale.setScalar(damp(group.scale.x, availableScale * (1 - storyBlend * .17 + spread * .12)))
    if (mesh.morphTargetInfluences) {
      mesh.morphTargetInfluences[0] = damp(mesh.morphTargetInfluences[0], Math.sin(spread * Math.PI) * .84 + (Math.sin(time * 1.2) + 1) * .035)
      mesh.morphTargetInfluences[1] = damp(mesh.morphTargetInfluences[1], MathUtils.smoothstep(spread, .50, 1) * .94)
    }
    pearl.color.copy(color.pearl).lerp(color.orchid, spread * .86)
    pearl.roughness = .16 + .10 * Math.sin(spread * Math.PI)
    pearl.transmission = lowQuality.current ? 0 : (compact ? .11 : .25) + spread * .15
    pearl.iridescence = .70 - spread * .19
    if (particles.current) {
      particles.current.rotation.z = spread * -.6
      particles.current.position.z = Math.sin(time * 1.1) * .15
      particles.current.scale.setScalar(1 + .15 * spread)
    }
    if (!painted.current && !gl.getContext().isContextLost()) {
      painted.current = true
      onReady(true)
    }
  })

  return <>
    <ambientLight intensity={.46} color="#d9ceff" />
    <directionalLight position={[3, 5, 6]} intensity={3.1} color="#ece4ff" />
    <directionalLight position={[-5, 2, 1]} intensity={1.6} color="#f0a4d5" />
    <directionalLight position={[1, -3, -4]} intensity={1.8} color="#a28cff" />
    <group ref={sculpture} scale={.001}>
      <mesh ref={surface} args={[geometry]}>
        <meshPhysicalMaterial ref={material} color="#e1d6f9" metalness={.63} roughness={.16} thickness={1.2}
          transmission={compact ? .11 : .25} iridescence={.7} iridescenceIOR={1.43}
          iridescenceThicknessRange={[135, 480]} ior={1.44} clearcoat={.85} clearcoatRoughness={.13} />
      </mesh>
      <group ref={particles}>
        {[[1.83, .91, .21, .126], [-1.52, -1.43, .23, .171], [1.30, -1.37, .1, .081]].map(([x, y, z, size]) => (
          <mesh key={x} position={[x, y, z]} rotation={[.4, y, -.45]} scale={[1, 1.45, .90]}>
            <sphereGeometry args={[size, 20, 12]} />
            <meshPhysicalMaterial color="#dbc4f5" roughness={.14} metalness={.62} clearcoat={.85} />
          </mesh>
        ))}
      </group>
    </group>
  </>
}

export default function SerumCanvas({ motion, compact, active, onReady, onUnavailable }: SceneProps & GraphicsAvailability & { active: boolean }) {
  return <Canvas
    aria-hidden="true"
    frameloop={active ? 'always' : 'never'}
    dpr={compact ? [1, 1.1] : [1, 1.5]}
    camera={{ position: [0, 0, 8.6], fov: 40 }}
    gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}
    resize={{ scroll: false }}
    onCreated={({ gl }) => {
      gl.toneMappingExposure = 1.16
      gl.transmissionResolutionScale = compact ? .54 : .69
    }}
  >
    <Sculpture motion={motion} compact={compact} onReady={onReady} onUnavailable={onUnavailable} />
  </Canvas>
}
