import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Deterministic smooth 2D value noise & ridged FBM for authentic Himalayan topography
function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2D(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function ridgedFbm(x, y, octaves = 5) {
  let sum = 0;
  let amp = 0.52;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    const n = noise2D(x * freq, y * freq);
    const ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
    sum += ridge * ridge * amp;
    freq *= 2.08;
    amp *= 0.48;
  }
  return sum;
}

// Procedural soft volumetric cloud sprite texture (zero external network fetches)
function createCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Layer soft asymmetric organic puffs for authentic Himalayan mist & cloud banks
  const puffs = [
    { x: 0.5, y: 0.5, r: 0.45, a: 0.42 },
    { x: 0.36, y: 0.52, r: 0.34, a: 0.32 },
    { x: 0.65, y: 0.48, r: 0.36, a: 0.32 },
    { x: 0.48, y: 0.42, r: 0.28, a: 0.26 },
    { x: 0.55, y: 0.58, r: 0.3, a: 0.24 },
  ];

  for (const p of puffs) {
    const gx = p.x * size;
    const gy = p.y * size;
    const gr = p.r * size;
    const grad = ctx.createRadialGradient(gx, gy, gr * 0.05, gx, gy, gr);
    grad.addColorStop(0, `rgba(242, 240, 233, ${p.a})`);
    grad.addColorStop(0.45, `rgba(218, 215, 206, ${p.a * 0.55})`);
    grad.addColorStop(1, 'rgba(218, 215, 206, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function EverestMassif() {
  const { geometry, wireGeometry } = useMemo(() => {
    const width = 22;
    const depth = 13;
    const segX = 144;
    const segZ = 96;
    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const cValley = new THREE.Color('#0E0E0D');
    const cSlate = new THREE.Color('#232320');
    const cRidge = new THREE.Color('#474740');
    const cOliveRock = new THREE.Color('#5E6250');
    const cSnow = new THREE.Color('#E8E5DC');
    const tmpColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Authentic Sagarmatha (Mt. Everest) pyramidal summit + West Shoulder (Nuptse) & East Lhotse ridge
      const dMain = Math.sqrt((x * 0.86) ** 2 + ((z + 0.6) * 1.15) ** 2);
      const everestPeak = Math.max(0, 1.0 - dMain / 5.4) ** 1.65 * 4.55;

      // Iconic sharp pyramidal ridge arms radiating from summit
      const ridgeArmW = Math.exp(-Math.abs(z + 0.5 + x * 0.22) * 0.72) * Math.exp(-((x + 2.8) ** 2) / 14) * 2.15;
      const ridgeArmE = Math.exp(-Math.abs(z + 0.35 - x * 0.18) * 0.68) * Math.exp(-((x - 3.3) ** 2) / 16) * 2.35;

      // Flanking Himalayan peaks (Nuptse left, Lhotse right)
      const dLeft = Math.sqrt(((x + 4.9) * 0.85) ** 2 + ((z - 0.5) * 1.0) ** 2);
      const leftPeak = Math.max(0, 1.0 - dLeft / 4.4) ** 1.55 * 2.55;

      const dRight = Math.sqrt(((x - 5.3) * 0.82) ** 2 + ((z + 0.2) * 1.0) ** 2);
      const rightPeak = Math.max(0, 1.0 - dRight / 4.8) ** 1.55 * 2.85;

      // Distant alpine foothills
      const dFarL = Math.sqrt(((x + 8.2) * 0.7) ** 2 + ((z + 2.0) * 0.9) ** 2);
      const farLeft = Math.max(0, 1.0 - dFarL / 4.5) ** 1.6 * 1.75;
      const dFarR = Math.sqrt(((x - 8.4) * 0.7) ** 2 + ((z + 1.8) * 0.9) ** 2);
      const farRight = Math.max(0, 1.0 - dFarR / 4.5) ** 1.6 * 1.85;

      const macro = Math.max(everestPeak, leftPeak, rightPeak, farLeft, farRight) + (ridgeArmW + ridgeArmE) * 0.42;

      // Crisp glacial crags and alpine striations
      const crag = ridgedFbm(x * 0.42 + 4.2, z * 0.42 + 2.1, 5);
      const fine = ridgedFbm(x * 1.25 - 1.7, z * 1.25 + 6.4, 3) * 0.26;
      const edgeFade =
        Math.max(0, 1.0 - (Math.abs(x) / (width * 0.5)) ** 3.2) *
        Math.max(0, 1.0 - (Math.abs(z) / (depth * 0.5)) ** 2.8);

      const height = Math.max(0, (macro * (0.72 + crag * 0.42) + fine * Math.min(1, macro * 0.45)) * edgeFade);
      pos.setY(i, height - 1.95);

      // Elevation-based editorial shading: obsidian base -> dark slate -> subtle olive-stone -> snow-dusted summit
      const normH = Math.min(1, height / 4.8);
      if (normH < 0.25) {
        tmpColor.copy(cValley).lerp(cSlate, normH / 0.25);
      } else if (normH < 0.55) {
        tmpColor.copy(cSlate).lerp(cRidge, (normH - 0.25) / 0.3);
        tmpColor.lerp(cOliveRock, 0.14);
      } else if (normH < 0.74) {
        tmpColor.copy(cRidge).lerp(cSnow, (normH - 0.55) / 0.26);
      } else {
        const snowFactor = Math.min(1, (normH - 0.65) / 0.35 + (crag - 0.5) * 0.35);
        tmpColor.copy(cRidge).lerp(cSnow, Math.max(0.35, snowFactor));
      }

      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Subtle secondary contour wireframe (architectural cloud-computing meets Sagarmatha)
    const wGeo = geo.clone();
    return { geometry: geo, wireGeometry: wGeo };
  }, []);

  return (
    <group position={[0, -0.62, -3.4]} rotation={[0.08, 0, 0]}>
      <mesh geometry={geometry} receiveShadow castShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.86}
          metalness={0.14}
          flatShading={false}
        />
      </mesh>
      {/* Ultra-subtle topographic contour lines catching light along the Himalayan massif */}
      <mesh geometry={wireGeometry} position={[0, 0.018, 0]}>
        <meshBasicMaterial
          color="#9FA58A"
          wireframe
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function FlowingCloudSea({ pointerRef, pulseRef }) {
  const cloudTexture = useMemo(() => createCloudTexture(), []);
  const meshRefs = useRef([]);

  // 28 layered volumetric cloud banks across foreground valley, mid-slope, and summit jet-stream
  const clouds = useMemo(() => {
    const list = [];
    for (let i = 0; i < 28; i++) {
      const layer = i < 12 ? 0 : i < 21 ? 1 : 2; // 0 = valley sea, 1 = mid slopes, 2 = summit jet-stream
      const baseX = ((i * 2.71) % 18) - 9;
      const baseY =
        layer === 0
          ? -1.65 + (i % 4) * 0.22
          : layer === 1
            ? -0.35 + (i % 4) * 0.34
            : 1.25 + (i % 3) * 0.38;
      const baseZ =
        layer === 0
          ? -1.2 - (i % 5) * 0.65
          : layer === 1
            ? -2.6 - (i % 4) * 0.6
            : -4.2 - (i % 3) * 0.55;
      const scaleX = layer === 0 ? 4.4 + (i % 3) * 1.1 : layer === 1 ? 3.8 + (i % 3) * 0.9 : 4.8 + (i % 2) * 1.3;
      const scaleY = scaleX * (layer === 2 ? 0.34 : 0.44);
      const speed = layer === 0 ? 0.16 + (i % 4) * 0.04 : layer === 1 ? 0.24 + (i % 3) * 0.05 : 0.34 + (i % 3) * 0.07;
      const opacity = layer === 0 ? 0.28 : layer === 1 ? 0.2 : 0.16;
      const phase = i * 1.37;
      list.push({ baseX, baseY, baseZ, scaleX, scaleY, speed, opacity, phase, layer });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = (pointerRef.current?.x ?? 0) * 5.2;
    const py = -(pointerRef.current?.y ?? 0) * 2.8;

    // Decay wind pulse smoothly
    if (pulseRef.current > 0.001) {
      pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 0, Math.min(delta * 2.2, 0.12));
    }
    const pulse = pulseRef.current;

    clouds.forEach((c, idx) => {
      const mesh = meshRefs.current[idx];
      if (!mesh) return;

      // Continuous Himalayan wind flow wrapping seamlessly across the ridge
      const span = 21;
      const flowX = ((c.baseX + t * c.speed + span / 2) % span) - span / 2;
      const driftY = c.baseY + Math.sin(t * 0.35 + c.phase) * 0.16;

      // Interactive pointer repulsion & swirl — clouds part smoothly around visitor's cursor/drag!
      const dx = flowX - px;
      const dy = driftY - py;
      const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
      const influence = Math.max(0, 1.0 - dist / 4.2);
      const pushStrength = influence * influence * (1.35 + pulse * 1.8);

      const targetX = flowX + (dx / dist) * pushStrength;
      const targetY = driftY + (dy / dist) * pushStrength * 0.55;
      const targetZ = c.baseZ - influence * 0.75 + pulse * 0.25 * Math.sin(c.phase);

      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, Math.min(delta * 4.5, 0.14));
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, Math.min(delta * 4.5, 0.14));
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, Math.min(delta * 4.5, 0.14));

      // Gentle billowing rotation and scale breathing
      mesh.rotation.z = Math.sin(t * 0.18 + c.phase) * 0.08 + (dx / dist) * influence * 0.12;
      const breathe = 1 + Math.sin(t * 0.4 + c.phase) * 0.05 + influence * 0.12 + pulse * 0.1;
      mesh.scale.set(c.scaleX * breathe, c.scaleY * breathe, 1);

      if (mesh.material) {
        mesh.material.opacity = c.opacity * (1 - influence * 0.28 + pulse * 0.25);
      }
    });
  });

  return (
    <group>
      {clouds.map((c, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[c.baseX, c.baseY, c.baseZ]}
          scale={[c.scaleX, c.scaleY, 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={cloudTexture}
            color={c.layer === 2 ? '#ECE9DF' : c.layer === 1 ? '#D8D6CB' : '#B5B4A8'}
            transparent
            opacity={c.opacity}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SummitSpindrift({ pointerRef }) {
  const pointsRef = useRef(null);
  const count = 160;

  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sd = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (hash2(i, 1.3) - 0.5) * 16;
      pos[i * 3 + 1] = (hash2(i, 4.7) - 0.32) * 5.6;
      pos[i * 3 + 2] = -1.2 - hash2(i, 8.9) * 5.2;
      sd[i * 3] = 0.25 + hash2(i, 12.1) * 0.55; // horizontal wind speed
      sd[i * 3 + 1] = hash2(i, 19.4) * Math.PI * 2; // wave phase
      sd[i * 3 + 2] = 0.06 + hash2(i, 23.7) * 0.14; // wave amp
    }
    return { positions: pos, seeds: sd };
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;
    const attr = pts.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      let x = attr.getX(i) + (seeds[i * 3] + px * 0.45) * delta;
      if (x > 8) x = -8;
      if (x < -8) x = 8;
      const y = attr.getY(i) + (Math.sin(t * 0.8 + seeds[i * 3 + 1]) * seeds[i * 3 + 2] - py * 0.18) * delta;
      const clampedY = y > 3.6 ? -1.8 : y < -2.0 ? 3.2 : y;
      attr.setXYZ(i, x, clampedY, attr.getZ(i));
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#E9E7E1"
        size={0.032}
        transparent
        opacity={0.38}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function InteractiveEverestScene({ pointerRef, pulseRef }) {
  const worldRef = useRef(null);
  const alpineLightRef = useRef(null);

  useFrame((state, delta) => {
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;

    if (worldRef.current) {
      // Smooth architectural camera-rig orbit responding to mouse/drag gestures
      worldRef.current.rotation.y = THREE.MathUtils.lerp(
        worldRef.current.rotation.y,
        px * 0.22,
        Math.min(delta * 3.2, 0.1)
      );
      worldRef.current.rotation.x = THREE.MathUtils.lerp(
        worldRef.current.rotation.x,
        py * 0.1,
        Math.min(delta * 3.2, 0.1)
      );
      worldRef.current.position.x = THREE.MathUtils.lerp(
        worldRef.current.position.x,
        -px * 0.55,
        Math.min(delta * 3.2, 0.1)
      );
    }

    if (alpineLightRef.current) {
      // Moving Himalayan rim light sweeping gently across Everest's snow-dusted crest
      alpineLightRef.current.position.x = THREE.MathUtils.lerp(
        alpineLightRef.current.position.x,
        2.5 + px * 6.5,
        Math.min(delta * 3.8, 0.12)
      );
      alpineLightRef.current.position.y = THREE.MathUtils.lerp(
        alpineLightRef.current.position.y,
        5.5 - py * 2.5,
        Math.min(delta * 3.8, 0.12)
      );
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#101010', 0.085]} />
      <ambientLight intensity={0.35} color="#D8D6CE" />
      <directionalLight
        ref={alpineLightRef}
        position={[2.5, 5.5, 2.5]}
        intensity={2.2}
        color="#F6F3EA"
      />
      <directionalLight position={[-6, 2.2, -3]} intensity={0.75} color="#8D9378" />
      <pointLight position={[0, 2.4, -2.2]} intensity={9} distance={14} decay={2} color="#E9E7E1" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#F7F6F2"
          position={[0, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.1}
          color="#8D9378"
          position={[-6, 1, 1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={5}
        />
      </Environment>

      <group ref={worldRef}>
        <EverestMassif />
        <FlowingCloudSea pointerRef={pointerRef} pulseRef={pulseRef} />
        <SummitSpindrift pointerRef={pointerRef} />
      </group>
    </>
  );
}

export default function Hero3DBackground({ pointerRef, pulseRef }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.72, 4.9], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full pointer-events-none"
    >
      <InteractiveEverestScene pointerRef={pointerRef} pulseRef={pulseRef} />
    </Canvas>
  );
}
