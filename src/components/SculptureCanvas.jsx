import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, Float } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalTotem({ activeIndex, onSelect }) {
  const groupRef = useRef(null);
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle pointer-responsive tilt + calm continuous rotation
      const targetRotY = t * 0.14 + state.pointer.x * 0.42;
      const targetRotX = state.pointer.y * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 3.2, 0.1)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 3.2, 0.1)
      );
    }

    // Smooth elevation & scale focus for the selected dimension
    refs.forEach((ref, idx) => {
      if (!ref.current) return;
      const isSelected = idx === activeIndex;
      const targetScale = isSelected ? 1.13 : 0.96;
      ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(delta * 5, 0.15));
    });
  });

  const handleClick = (idx) => (e) => {
    e.stopPropagation();
    onSelect(idx);
  };

  return (
    <group ref={groupRef} position={[0, 0.04, 0]} scale={0.82}>
      {/* Central Quiet Architectural Axis Plinth */}
      <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.045, 0.045, 2.85, 32]} />
        <meshStandardMaterial color="#3A3A36" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* 01 — Technology: Brushed Dark Titanium Faceted Monolith */}
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.14}>
        <mesh
          ref={refs[0]}
          position={[0, 0.92, 0]}
          rotation={[0.25, 0.65, 0.15]}
          castShadow
          receiveShadow
          onClick={handleClick(0)}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color={activeIndex === 0 ? '#232422' : '#31322F'}
            metalness={0.76}
            roughness={0.24}
          />
        </mesh>
      </Float>

      {/* 02 — Cloud & Infrastructure: Sculpted Travertine Limestone Modular Slab */}
      <Float speed={0.95} rotationIntensity={0.05} floatIntensity={0.1}>
        <group
          ref={refs[1]}
          position={[-0.86, 0.18, 0.42]}
          rotation={[0.08, 0.4, -0.05]}
          onClick={handleClick(1)}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
            <boxGeometry args={[0.92, 0.24, 0.66]} />
            <meshStandardMaterial
              color={activeIndex === 1 ? '#EAE6DC' : '#DDD8CE'}
              metalness={0.04}
              roughness={0.82}
            />
          </mesh>
          <mesh castShadow receiveShadow position={[0.08, -0.14, -0.04]}>
            <boxGeometry args={[0.78, 0.2, 0.56]} />
            <meshStandardMaterial color="#CFC9BD" metalness={0.06} roughness={0.78} />
          </mesh>
        </group>
      </Float>

      {/* 03 — Management: Matte Warm Ceramic Architectural Ring */}
      <Float speed={0.85} rotationIntensity={0.1} floatIntensity={0.12}>
        <mesh
          ref={refs[2]}
          position={[0, -0.18, 0]}
          rotation={[Math.PI / 2.25, 0.18, 0]}
          castShadow
          receiveShadow
          onClick={handleClick(2)}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <torusGeometry args={[1.08, 0.11, 32, 96]} />
          <meshStandardMaterial
            color={activeIndex === 2 ? '#F4F1E8' : '#E5E1D6'}
            metalness={0.05}
            roughness={0.58}
          />
        </mesh>
      </Float>

      {/* 04 — Entrepreneurship: Smoked Translucent Architectural Glass Prism */}
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.16}>
        <mesh
          ref={refs[3]}
          position={[0.92, 0.22, -0.35]}
          rotation={[0.22, -0.5, 0.14]}
          castShadow
          receiveShadow
          onClick={handleClick(3)}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <cylinderGeometry args={[0.0, 0.52, 0.86, 4]} />
          <meshPhysicalMaterial
            color={activeIndex === 3 ? '#5E5D55' : '#4C4B46'}
            metalness={0.08}
            roughness={0.14}
            transmission={0.68}
            thickness={1.1}
            ior={1.46}
            clearcoat={0.7}
            clearcoatRoughness={0.15}
          />
        </mesh>
      </Float>

      {/* 05 — Research & Innovation: Muted Olive Anodized Sculptural Sphere & Collar */}
      <Float speed={1.0} rotationIntensity={0.07} floatIntensity={0.12}>
        <group
          ref={refs[4]}
          position={[0.25, -0.92, 0.52]}
          onClick={handleClick(4)}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.42, 48, 48]} />
            <meshStandardMaterial
              color={activeIndex === 4 ? '#7E8369' : '#6F735D'}
              metalness={0.28}
              roughness={0.38}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.35, 0]} castShadow>
            <torusGeometry args={[0.56, 0.032, 20, 64]} />
            <meshStandardMaterial color="#30302D" metalness={0.75} roughness={0.28} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function SculptureCanvas({ activeIndex, onSelect }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.22, 5.35], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.65} color="#F7F6F2" />
      <directionalLight
        position={[4.5, 6.5, 4.5]}
        intensity={1.5}
        color="#FFFDF8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 2.5, -3.5]} intensity={0.55} color="#E2E0D5" />

      {/* 100% Procedural Studio Lightformers — zero external HDR fetch */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#FCFBF7"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#E9E7E1"
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="circle"
          intensity={0.9}
          color="#D5D7CB"
          position={[5, -1, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={4}
        />
      </Environment>

      <ArchitecturalTotem activeIndex={activeIndex} onSelect={onSelect} />

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.28}
        scale={7.5}
        blur={2.4}
        far={3.5}
        color="#1D1D1A"
      />
    </Canvas>
  );
}
