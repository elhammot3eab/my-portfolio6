import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { palettes } from './palette.js';
import { makeCodeTexture, makeTextTexture } from './textures.js';

const pointer = { x: 0, y: 0 };

function Orbiter({ radius, speed, tilt, size, color, offset = 0 }) {
  const g = useRef();
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * speed;
  });
  return (
    <group rotation={[tilt[0], tilt[1], tilt[2]]}>
      <group ref={g} rotation={[0, offset, 0]}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[size, 20, 20]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}

function Ring({ radius, tilt, color, speed, opacity = 0.7 }) {
  const ref = useRef();
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <torusGeometry args={[radius, 0.016, 12, 140]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function FloatGlyph({ text, position, height, color, phase = 0 }) {
  const ref = useRef();
  const { tex, aspect } = useMemo(() => makeTextTexture(text, { color, fontPx: 96, glow: 18 }), [text, color]);
  useEffect(() => () => tex.dispose(), [tex]);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.9 + phase) * 0.14;
  });
  return (
    <sprite ref={ref} position={position} scale={[height * aspect, height, 1]}>
      <spriteMaterial map={tex} transparent opacity={0.95} depthWrite={false} />
    </sprite>
  );
}

function Illustration({ pal }) {
  const group = useRef();
  const panelTex = useMemo(() => makeCodeTexture(pal.isDark), [pal.isDark]);
  useEffect(() => () => panelTex.dispose(), [panelTex]);

  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const core = useRef();
  const wire = useRef();
  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.35 + Math.sin(clock.elapsedTime * 0.3) * 0.15, 3, d);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * 0.2, 3, d);
    }
    if (core.current) {
      core.current.rotation.y += d * 0.35;
      core.current.rotation.x += d * 0.15;
    }
    if (wire.current) {
      wire.current.rotation.y -= d * 0.25;
      wire.current.rotation.z += d * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* code editor window behind the core */}
      <mesh position={[0.15, -0.1, -1.9]} rotation={[0, 0.18, 0]}>
        <planeGeometry args={[4.6, 2.875]} />
        <meshBasicMaterial map={panelTex} transparent depthWrite={false} />
      </mesh>

      {/* glass core + glowing nucleus */}
      <mesh ref={core}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color={pal.wine}
          flatShading
          metalness={0.55}
          roughness={0.25}
          transparent
          opacity={0.62}
          emissive={pal.burgundy}
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={pal.glow} transparent opacity={0.95} />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial wireframe color={pal.primary} transparent opacity={0.5} />
      </mesh>

      {/* orbits */}
      <Ring radius={2.1} tilt={[Math.PI / 2.3, 0, 0]} color={pal.primary} speed={0.3} />
      <Ring radius={2.55} tilt={[Math.PI / 3, Math.PI / 4, 0]} color={pal.rose} speed={-0.22} opacity={0.55} />
      <Orbiter radius={2.1} speed={0.9} tilt={[Math.PI / 2.3, 0, 0]} size={0.1} color={pal.glow} />
      <Orbiter radius={2.1} speed={0.9} tilt={[Math.PI / 2.3, 0, 0]} size={0.07} color={pal.primary} offset={Math.PI} />
      <Orbiter radius={2.55} speed={-0.65} tilt={[Math.PI / 3, Math.PI / 4, 0]} size={0.09} color={pal.rose} offset={1.5} />

      {/* programming symbols */}
      <FloatGlyph text="</>" position={[-2.3, 1.5, 0.6]} height={0.6} color={pal.primary} />
      <FloatGlyph text="{ }" position={[2.4, -1.4, 0.8]} height={0.6} color={pal.rose} phase={1.5} />
      <FloatGlyph text="01" position={[2.2, 1.7, -0.2]} height={0.45} color={pal.primary} phase={3} />
      <FloatGlyph text="SQL" position={[-2.2, -1.6, 0.6]} height={0.42} color={pal.rose} phase={4.5} />
    </group>
  );
}

export default function HeroScene({ theme, lite, active = true }) {
  const pal = palettes[theme] || palettes.dark;
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, lite ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={pal.isDark ? 0.7 : 1.0} />
      <directionalLight position={[4, 4, 5]} intensity={2.6} color={pal.primary} />
      <directionalLight position={[-5, -2, 3]} intensity={1.8} color={pal.isDark ? '#d3507c' : '#ffffff'} />
      <Illustration pal={pal} />
    </Canvas>
  );
}
