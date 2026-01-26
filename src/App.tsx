import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { CameraControls, Environment, ContactShadows, Text } from '@react-three/drei'
import { Vector3 } from 'three'
import './App.css'

function Scene() {
  const controlsRef = useRef<CameraControls>(null!)

  const focusView = (position: Vector3, target: Vector3) => {
    controlsRef.current?.setLookAt(
      position.x, position.y, position.z,
      target.x, target.y, target.z,
      true
    )
  }

  return (
    <>
      <CameraControls ref={controlsRef} maxPolarAngle={Math.PI / 2} minPolarAngle={0} />
      <Environment preset="city" />
      
      <group position={[0, -1, 0]}>
        <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} color="#8a6246" />
        
        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>

        {/* Object 1: Orange Box */}
        <mesh 
          position={[-2.5, 0.5, 1]} 
          onClick={(e) => {
            e.stopPropagation()
            focusView(new Vector3(-2.5, 2, 5), new Vector3(-2.5, 0.5, 1))
          }}
          onPointerOver={() => document.body.style.cursor = 'pointer'}
          onPointerOut={() => document.body.style.cursor = 'auto'}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        {/* Object 2: Pink Sphere */}
        <mesh 
          position={[2.5, 0.5, 1]} 
          onClick={(e) => {
            e.stopPropagation()
            focusView(new Vector3(2.5, 2, 5), new Vector3(2.5, 0.5, 1))
          }}
          onPointerOver={() => document.body.style.cursor = 'pointer'}
          onPointerOut={() => document.body.style.cursor = 'auto'}
        >
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="hotpink" />
        </mesh>

        {/* Object 3: Cyan TorusKnot */}
        <mesh 
          position={[0, 0.8, -2]} 
          onClick={(e) => {
            e.stopPropagation()
            focusView(new Vector3(0, 2, 2), new Vector3(0, 0.8, -2))
          }}
          onPointerOver={() => document.body.style.cursor = 'pointer'}
          onPointerOut={() => document.body.style.cursor = 'auto'}
        >
          <torusKnotGeometry args={[0.5, 0.2, 128, 32]} />
          <meshStandardMaterial color="cyan" />
        </mesh>
        
        <Text 
            position={[0, 2.5, -2]} 
            fontSize={0.4} 
            color="#333"
            anchorX="center"
            anchorY="middle"
        >
            Click objects to focus
        </Text>
      </group>
    </>
  )
}

export default function App() {
  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
      <Scene />
    </Canvas>
  )
}
