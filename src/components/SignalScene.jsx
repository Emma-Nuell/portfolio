import { useRef, useMemo, useEffect, useState, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ——————————————————————————————————————————————
   SignalScene — Interactive Circuit-Board Node Grid

   A grid of dots that react to cursor proximity:
   - Nearby nodes light up in copper
   - Connections form between illuminated nodes
   - Signals ripple outward like electricity on a PCB
   - prefers-reduced-motion: gentle ambient pulse waves
   —————————————————————————————————————————————— */

const GRID_COLS = 32
const GRID_ROWS = 18
const NODE_COUNT = GRID_COLS * GRID_ROWS
const SPACING = 0.45
const INFLUENCE_RADIUS = 2.5
const CONNECT_RADIUS = 1.0
const MAX_CONNECTIONS = 800

// ——— Hook: detect prefers-reduced-motion ———
function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

// ——— Color constants ———
const COLOR_DIM = new THREE.Color('#1C2645')
const COLOR_COPPER = new THREE.Color('#C97B3D')
const COLOR_BRIGHT = new THREE.Color('#D4934F')

// ——— The node grid ———
function NodeGrid({ reducedMotion }) {
  const pointsRef = useRef()
  const linesRef = useRef()
  const mouseWorld = useRef(new THREE.Vector2(100, 100)) // off-screen initially
  const mouseSmooth = useRef(new THREE.Vector2(100, 100))
  const ripples = useRef([]) // { center: Vector2, time: number }

  const { viewport } = useThree()

  // Build grid positions centered on origin
  const { basePositions, gridPositions2D } = useMemo(() => {
    const positions = new Float32Array(NODE_COUNT * 3)
    const positions2D = []
    const offsetX = ((GRID_COLS - 1) * SPACING) / 2
    const offsetY = ((GRID_ROWS - 1) * SPACING) / 2

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const idx = (row * GRID_COLS + col) * 3
        const x = col * SPACING - offsetX
        const y = row * SPACING - offsetY
        positions[idx] = x
        positions[idx + 1] = y
        positions[idx + 2] = 0
        positions2D.push(new THREE.Vector2(x, y))
      }
    }
    return { basePositions: positions, gridPositions2D: positions2D }
  }, [])

  // Pre-allocate buffers
  const colorBuffer = useMemo(() => {
    const colors = new Float32Array(NODE_COUNT * 3)
    for (let i = 0; i < NODE_COUNT; i++) {
      colors[i * 3] = COLOR_DIM.r
      colors[i * 3 + 1] = COLOR_DIM.g
      colors[i * 3 + 2] = COLOR_DIM.b
    }
    return colors
  }, [])

  const sizeBuffer = useMemo(() => {
    return new Float32Array(NODE_COUNT).fill(2.0)
  }, [])

  // Connection line buffers
  const linePositions = useMemo(
    () => new Float32Array(MAX_CONNECTIONS * 6),
    []
  )
  const lineColors = useMemo(
    () => new Float32Array(MAX_CONNECTIONS * 6),
    []
  )

  // Track mouse in world coordinates
  const onPointerMove = useCallback(
    (e) => {
      mouseWorld.current.set(
        (e.pointer.x * viewport.width) / 2,
        (e.pointer.y * viewport.height) / 2
      )
    },
    [viewport]
  )

  // Spawn ripples on click/tap
  const onPointerDown = useCallback(() => {
    ripples.current.push({
      center: mouseSmooth.current.clone(),
      time: 0,
    })
    // Cap ripple count
    if (ripples.current.length > 5) ripples.current.shift()
  }, [])

  useFrame(({ clock, pointer, viewport: vp }) => {
    // Update mouse world position each frame (handles viewport resize)
    mouseWorld.current.set(
      (pointer.x * vp.width) / 2,
      (pointer.y * vp.height) / 2
    )

    // Smooth mouse lerp
    mouseSmooth.current.lerp(mouseWorld.current, 0.08)

    const t = clock.elapsedTime
    const mx = reducedMotion
      ? Math.sin(t * 0.4) * 3
      : mouseSmooth.current.x
    const my = reducedMotion
      ? Math.cos(t * 0.3) * 2
      : mouseSmooth.current.y

    const cursorPos = new THREE.Vector2(mx, my)

    // Update ripple timers
    ripples.current.forEach((r) => (r.time += 0.016))
    ripples.current = ripples.current.filter((r) => r.time < 2.0)

    // Ambient pulse wave (always present, subtle)
    const pulseCenter = new THREE.Vector2(
      Math.sin(t * 0.5) * 4,
      Math.cos(t * 0.35) * 3
    )
    const pulseRadius = ((t * 1.5) % 8) 

    let connectionCount = 0
    const activeNodes = []

    // ——— Update each node ———
    for (let i = 0; i < NODE_COUNT; i++) {
      const pos = gridPositions2D[i]
      const dist = pos.distanceTo(cursorPos)

      // Cursor influence (0 → 1, 1 at center)
      let influence = Math.max(0, 1 - dist / INFLUENCE_RADIUS)
      influence = influence * influence // quadratic falloff for softer edge

      // Ambient pulse influence
      const pulseDist = Math.abs(pos.distanceTo(pulseCenter) - pulseRadius)
      const pulseInfluence = Math.max(0, 1 - pulseDist / 0.8) * 0.15

      // Ripple influence
      let rippleInfluence = 0
      for (const ripple of ripples.current) {
        const rippleRadius = ripple.time * 4
        const rippleDist = Math.abs(pos.distanceTo(ripple.center) - rippleRadius)
        const rippleFade = Math.max(0, 1 - ripple.time / 2.0)
        rippleInfluence += Math.max(0, 1 - rippleDist / 0.6) * rippleFade * 0.6
      }

      const totalInfluence = Math.min(1, influence + pulseInfluence + rippleInfluence)

      // Color: lerp from dim → copper → bright
      const color = new THREE.Color()
      if (totalInfluence < 0.5) {
        color.lerpColors(COLOR_DIM, COLOR_COPPER, totalInfluence * 2)
      } else {
        color.lerpColors(COLOR_COPPER, COLOR_BRIGHT, (totalInfluence - 0.5) * 2)
      }

      colorBuffer[i * 3] = color.r
      colorBuffer[i * 3 + 1] = color.g
      colorBuffer[i * 3 + 2] = color.b

      // Size: nodes near cursor grow
      sizeBuffer[i] = 2.0 + totalInfluence * 4.0

      // Slight Z displacement for depth
      const zDisp = totalInfluence * 0.15
      if (pointsRef.current) {
        const posAttr = pointsRef.current.geometry.attributes.position
        posAttr.array[i * 3 + 2] = zDisp
      }

      // Track active nodes for connections
      if (totalInfluence > 0.15) {
        activeNodes.push({ index: i, pos, influence: totalInfluence })
      }
    }

    // ——— Build connections between nearby active nodes ———
    for (let a = 0; a < activeNodes.length && connectionCount < MAX_CONNECTIONS; a++) {
      for (
        let b = a + 1;
        b < activeNodes.length && connectionCount < MAX_CONNECTIONS;
        b++
      ) {
        const nodeA = activeNodes[a]
        const nodeB = activeNodes[b]
        const d = nodeA.pos.distanceTo(nodeB.pos)

        if (d < CONNECT_RADIUS) {
          const alpha = Math.min(nodeA.influence, nodeB.influence) * (1 - d / CONNECT_RADIUS)
          const idx = connectionCount * 6

          // Line start
          linePositions[idx] = nodeA.pos.x
          linePositions[idx + 1] = nodeA.pos.y
          linePositions[idx + 2] = 0.05
          // Line end
          linePositions[idx + 3] = nodeB.pos.x
          linePositions[idx + 4] = nodeB.pos.y
          linePositions[idx + 5] = 0.05

          // Line color with alpha baked in (premultiplied)
          const lineColor = new THREE.Color().lerpColors(
            COLOR_DIM,
            COLOR_COPPER,
            alpha
          )
          lineColors[idx] = lineColor.r
          lineColors[idx + 1] = lineColor.g
          lineColors[idx + 2] = lineColor.b
          lineColors[idx + 3] = lineColor.r
          lineColors[idx + 4] = lineColor.g
          lineColors[idx + 5] = lineColor.b

          connectionCount++
        }
      }
    }

    // ——— Update GPU buffers ———
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry
      geo.attributes.position.needsUpdate = true
      geo.attributes.color.needsUpdate = true
      geo.attributes.size.needsUpdate = true
    }

    if (linesRef.current) {
      const geo = linesRef.current.geometry
      geo.setDrawRange(0, connectionCount * 2)
      geo.attributes.position.needsUpdate = true
      geo.attributes.color.needsUpdate = true
    }
  })

  // ——— Shader materials ———
  const pointsMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (200.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.2, d);
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    []
  )

  const linesMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      }),
    []
  )

  return (
    <group onPointerMove={onPointerMove} onPointerDown={onPointerDown}>
      {/* Invisible plane to capture pointer events */}
      <mesh visible={false}>
        <planeGeometry args={[50, 50]} />
        <meshBasicMaterial />
      </mesh>

      {/* Node dots */}
      <points ref={pointsRef} material={pointsMaterial}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NODE_COUNT}
            array={basePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={NODE_COUNT}
            array={colorBuffer}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={NODE_COUNT}
            array={sizeBuffer}
            itemSize={1}
          />
        </bufferGeometry>
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef} material={linesMaterial}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={MAX_CONNECTIONS * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={MAX_CONNECTIONS * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
      </lineSegments>
    </group>
  )
}

// ——— Exported scene ———
export default function SignalScene() {
  const reducedMotion = useReducedMotion()

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <NodeGrid reducedMotion={reducedMotion} />
    </Canvas>
  )
}
