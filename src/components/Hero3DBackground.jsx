import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Float } from '@react-three/drei';
import * as THREE from 'three';

function KineticHeroArchitecture({ pointerRef }) {
  const rigRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const accentRingRef = useRef(null);
  const keyLightRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;

    if (rigRef.current) {
      const targetRotY = px * 0.45 + Math.sin(t * 0.22) * 0.08;
      const targetRotX = -py * 0.28 + Math.cos(t * 0.18) * 0.05;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 3.5, 0.12)
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 3.5, 0.12)
      );
      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        px * 0.45,
        Math.min(delta * 3.2, 0.1)
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        -py * 0.25 + 0.12,
        Math.min(delta * 3.2, 0.1)
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.075;
      outerRingRef.current.rotation.x = Math.PI * 0.36 + py * 0.16;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.11;
      innerRingRef.current.rotation.y = Math.PI * 0.22 + px * 0.22;
    }
    if (accentRingRef.current) {
      accentRingRef.current.rotation.z = t * 0.055;
      accentRingRef.current.rotation.x = -Math.PI * 0.28 - py * 0.14;
    }
    if (keyLightRef.current) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        px * 4.5,
        Math.min(delta * 4, 0.12)
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        2.5 - py * 2.5,
        Math.min(delta * 4, 0.12)
      );
    }
  });

  return (
    <>
      <pointLight
        ref={keyLightRef}
        position={[0, 2.5, 3.2]}
        intensity={18}
        distance={14}
        decay={2}
        color="#EFECE2"
      />
      <pointLight position={[-4.5, -1.2, 1.5]} intensity={6} distance={12} color="#8D9277" />

      <group ref={rigRef} position={[0, 0.12, -1.2]}>
        {/* Outer Brushed Dark Titanium Architectural Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI * 0.36, 0.22, 0]}>
          <torusGeometry args={[2.55, 0.022, 24, 128]} />
          <meshStandardMaterial color="#8E8C82" metalness={0.86} roughness={0.26} />
        </mesh>

        {/* Inner Warm Alabaster-Bronze Orbital Ring */}
        <mesh ref={innerRingRef} rotation={[0.42, Math.PI * 0.22, 0.1]}>
          <torusGeometry args={[1.92, 0.014, 20, 112]} />
          <meshStandardMaterial color="#D6D2C4" metalness={0.78} roughness={0.3} />
        </mesh>

        {/* Muted Olive Anodized Counter-Ring */}
        <mesh ref={accentRingRef} rotation={[-Math.PI * 0.28, -0.35, 0.2]}>
          <torusGeometry args={[2.95, 0.011, 20, 128]} />
          <meshStandardMaterial color="#777B64" metalness={0.68} roughness={0.34} />
        </mesh>

        {/* Sculpted Architectural Monoliths Floating in Deep Perspective */}
        <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.35}>
          <mesh position={[-2.95, 0.85, -0.9]} rotation={[0.4, 0.6, 0.2]}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#2C2C29" metalness={0.82} roughness={0.24} />
          </mesh>
        </Float>

        <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh position={[3.05, 0.55, -0.75]} rotation={[0.3, -0.5, 0.18]}>
            <boxGeometry args={[0.52, 0.52, 0.16]} />
            <meshStandardMaterial color="#777B64" metalness={0.55} roughness={0.38} />
          </mesh>
        </Float>

        <Float speed={1.25} rotationIntensity={0.22} floatIntensity={0.28}>
          <mesh position={[-2.45, -1.05, -0.5]} rotation={[0.25, 0.4, -0.25]}>
            <cylinderGeometry args={[0.0, 0.28, 0.54, 4]} />
            <meshPhysicalMaterial
              color="#63625A"
              metalness={0.18}
              roughness={0.16}
              transmission={0.55}
              thickness={0.9}
              ior={1.45}
            />
          </mesh>
        </Float>

        <Float speed={0.95} rotationIntensity={0.18} floatIntensity={0.32}>
          <mesh position={[2.55, -0.95, -0.6]} rotation={[0.5, 0.2, 0.3]}>
            <icosahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#CFCBC0" metalness={0.35} roughness={0.45} />
          </mesh>
        </Float>

        {/* Subtle Architectural Vertical Light Slabs */}
        <mesh position={[-3.6, 0.1, -2.2]} rotation={[0, 0.28, 0]}>
          <boxGeometry args={[0.04, 3.8, 0.35]} />
          <meshStandardMaterial color="#2A2A27" metalness={0.75} roughness={0.32} />
        </mesh>
        <mesh position={[3.6, -0.1, -2.2]} rotation={[0, -0.28, 0]}>
          <boxGeometry args={[0.04, 3.8, 0.35]} />
          <meshStandardMaterial color="#2A2A27" metalness={0.75} roughness={0.32} />
        </mesh>
      </group>
    </>
  );
}

export default function Hero3DBackground({ pointerRef }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full pointer-events-none"
    >
      <ambientLight intensity={0.38} color="#E9E7E1" />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#F7F6F2" />
      <directionalLight position={[-4, -2, -2]} intensity={0.45} color="#777B64" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F7F6F2"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.4}
          color="#9A9E86"
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={4}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#D5D2C7"
          position={[5, -1, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>

      <KineticHeroArchitecture pointerRef={pointerRef} />
    </Canvas>
  );
}
