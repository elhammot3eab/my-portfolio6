import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { palettes } from './palette.js';
import { makeTextTexture } from './textures.js';

const TRAVEL = 27; // how far the camera descends over the full page
const input = { scroll: 0, px: 0, py: 0 };

function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- camera rig: scroll + pointer parallax ---------- */
function Rig() {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      input.scroll = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onMove = (e) => {
      input.px = (e.clientX / window.innerWidth - 0.5) * 2;
      input.py = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -input.scroll * TRAVEL, 3, d);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, input.px * 0.7, 2, d);
    camera.lookAt(camera.position.x * 0.3, camera.position.y - input.py * 0.4, -6);
  });
  return null;
}

/* ---------- gentle floating wrapper ---------- */
function Floaty({ children, position, speed = 1, amp = 0.35, rot = 0.15 }) {
  const g = useRef();
  const phase = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.elapsedTime * speed + phase;
    g.current.position.y = Math.sin(t) * amp;
    g.current.rotation.z = Math.sin(t * 0.6) * rot;
  });
  return (
    <group position={position}>
      <group ref={g}>{children}</group>
    </group>
  );
}

/* ---------- 3D geometric shapes ---------- */
const GEOMETRIES = {
  ico: <icosahedronGeometry args={[1, 1]} />,
  oct: <octahedronGeometry args={[1, 0]} />,
  box: <boxGeometry args={[1.3, 1.3, 1.3]} />,
  torus: <torusGeometry args={[1, 0.35, 16, 48]} />,
  knot: <torusKnotGeometry args={[0.8, 0.27, 96, 14]} />,
  dodeca: <dodecahedronGeometry args={[1, 0]} />,
};

function Shape({ kind, scale, tone, wire, pal }) {
  const ref = useRef();
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.12;
    ref.current.rotation.y += dt * 0.18;
  });

  if (tone === 'glass') {
    return (
      <group scale={scale}>
        <mesh ref={ref}>
          <sphereGeometry args={[1, 40, 40]} />
          <meshStandardMaterial
            color={pal.primary}
            transparent
            opacity={pal.isDark ? 0.26 : 0.3}
            roughness={0.05}
            metalness={0.2}
            emissive={pal.wine}
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh scale={0.42}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color={pal.glow} transparent opacity={0.9} />
        </mesh>
      </group>
    );
  }

  const color = pal[tone];
  return (
    <mesh ref={ref} scale={scale}>
      {GEOMETRIES[kind]}
      {wire ? (
        <meshBasicMaterial wireframe color={color} transparent opacity={pal.wireOpacity} />
      ) : (
        <meshStandardMaterial
          color={color}
          metalness={0.5}
          roughness={0.3}
          flatShading
          transparent
          opacity={pal.shapeOpacity}
          emissive={color}
          emissiveIntensity={pal.isDark ? 0.22 : 0.08}
        />
      )}
    </mesh>
  );
}

const SHAPES = [
  { kind: 'ico', p: [-6, 1.5, -3], s: 1.3, tone: 'primary', wire: true },
  { kind: 'knot', p: [6.5, -2, -4], s: 0.8, tone: 'wine' },
  { kind: 'sphere', p: [5.5, 2.5, -2], s: 1.1, tone: 'glass' },
  { kind: 'oct', p: [-7, -5, -2], s: 1, tone: 'rose' },
  { kind: 'box', p: [7, -8, -3], s: 1, tone: 'primary', wire: true },
  { kind: 'sphere', p: [-5.5, -10, -2], s: 1.4, tone: 'glass' },
  { kind: 'torus', p: [6, -13, -3], s: 1, tone: 'rose' },
  { kind: 'ico', p: [-7, -15.5, -3], s: 1.2, tone: 'wine' },
  { kind: 'dodeca', p: [7, -18, -2], s: 1, tone: 'primary', wire: true },
  { kind: 'sphere', p: [-6, -21, -2], s: 1, tone: 'glass' },
  { kind: 'knot', p: [6.5, -24, -3], s: 0.7, tone: 'rose' },
  { kind: 'oct', p: [-6.5, -26.5, -2], s: 1, tone: 'primary', wire: true },
];

/* ---------- glyph / code-snippet sprites ---------- */
function Glyph({ text, position, height, opacity, color, fontPx, glow, weight = 600 }) {
  const { tex, aspect } = useMemo(
    () => makeTextTexture(text, { color, fontPx, glow, weight }),
    [text, color, fontPx, glow, weight]
  );
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <Floaty position={position} amp={0.28} speed={0.5 + (text.length % 5) * 0.08}>
      <sprite scale={[height * aspect, height, 1]}>
        <spriteMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
      </sprite>
    </Floaty>
  );
}

const GLYPHS = [
  ['</>', [-6.2, 2.8, -2], 1.0],
  ['{ }', [6.4, 0.5, -3], 1.1],
  ['01', [-7.2, -3, -3], 0.8],
  ['=>', [7, -5.5, -2], 0.8],
  ['[ ]', [-6, -7.8, -3], 1.0],
  ['SQL', [6.6, -10.5, -3], 0.8],
  ['#', [-7, -12.5, -2], 1.0],
  ['O(n)', [7, -15.2, -3], 0.8],
  ['&&', [-6.4, -17.8, -2], 0.8],
  ['λ', [6.5, -20.5, -3], 1.1],
  ['C#', [-7, -22.5, -3], 0.9],
  ['( )', [6.8, -25, -2], 1.0],
  ['10110', [-6, -27, -3], 0.7],
];

const SNIPPETS = [
  ['for (int i = 0; i < n; i++)', [-3.2, 3.2, -5]],
  ['SELECT * FROM pharmacies;', [3.4, -1.2, -6]],
  ['class Pharmacy : IEntity { }', [-3.6, -4.6, -6]],
  ['def solve(graph): return bfs(graph)', [3.6, -8.2, -6]],
  ['git commit -m "build"', [-3.4, -11.3, -6]],
  ['binarySearch(arr, target)', [3.4, -14.4, -6]],
  ['Route::get("/", fn() => view("home"));', [-3.5, -18.4, -6]],
  ['public interface IRepository<T>', [3.5, -22.2, -6]],
  ['<div class="portfolio"></div>', [-3.2, -25.6, -6]],
];

/* ---------- particles ---------- */
function Particles({ count, pal }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const r = rng(11);
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (r() - 0.5) * 30;
      a[i * 3 + 1] = 8 - r() * 42;
      a[i * 3 + 2] = -r() * 14 + 2;
    }
    return a;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.012;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        color={pal.isDark ? pal.primary : pal.wine}
        transparent
        opacity={pal.isDark ? 0.75 : 0.55}
        depthWrite={false}
        blending={pal.isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

/* ---------- connected digital nodes ---------- */
function Network({ count, pal, spread }) {
  const lineMat = useRef();
  const pulseRefs = useRef([]);
  const data = useMemo(() => {
    const r = rng(7);
    const pts = [];
    for (let i = 0; i < count; i++) {
      pts.push(new THREE.Vector3((r() - 0.5) * 16 * spread, 4 - r() * 32, -3 - r() * 5));
    }
    const edges = [];
    const seg = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.7) {
          edges.push([i, j]);
          seg.push(pts[i], pts[j]);
        }
      }
    }
    return {
      pts,
      edges,
      lineGeo: new THREE.BufferGeometry().setFromPoints(seg),
      pointGeo: new THREE.BufferGeometry().setFromPoints(pts),
    };
  }, [count, spread]);

  const pulses = useMemo(() => {
    const step = Math.max(1, Math.floor(data.edges.length / 8));
    return data.edges.filter((_, i) => i % step === 0).slice(0, 8);
  }, [data]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (lineMat.current) lineMat.current.opacity = pal.lineOpacity + Math.sin(t * 0.8) * 0.08;
    pulses.forEach(([a, b], i) => {
      const m = pulseRefs.current[i];
      if (!m) return;
      const k = (t * 0.25 + i * 0.37) % 1;
      m.position.lerpVectors(data.pts[a], data.pts[b], k);
    });
  });

  return (
    <group>
      <lineSegments geometry={data.lineGeo}>
        <lineBasicMaterial ref={lineMat} color={pal.rose} transparent opacity={pal.lineOpacity} depthWrite={false} />
      </lineSegments>
      <points geometry={data.pointGeo}>
        <pointsMaterial size={0.17} sizeAttenuation color={pal.isDark ? pal.primary : pal.wine} transparent opacity={0.85} depthWrite={false} />
      </points>
      {pulses.map((_, i) => (
        <mesh key={i} ref={(el) => (pulseRefs.current[i] = el)}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshBasicMaterial color={pal.glow} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- database stack ---------- */
function DatabaseStack({ position, scale = 1, pal }) {
  const g = useRef();
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.25;
  });
  return (
    <Floaty position={position} amp={0.3} speed={0.7}>
      <group ref={g} scale={scale}>
        {[0.62, 0, -0.62].map((y, i) => (
          <group key={i} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[0.9, 0.9, 0.42, 28]} />
              <meshStandardMaterial
                color={i === 1 ? pal.wine : pal.burgundy}
                metalness={0.4}
                roughness={0.35}
                transparent
                opacity={pal.isDark ? 0.8 : 0.6}
                emissive={pal.wine}
                emissiveIntensity={pal.isDark ? 0.25 : 0.08}
              />
            </mesh>
            <mesh scale={1.04}>
              <cylinderGeometry args={[0.9, 0.9, 0.42, 20]} />
              <meshBasicMaterial wireframe color={pal.primary} transparent opacity={0.3} />
            </mesh>
          </group>
        ))}
      </group>
    </Floaty>
  );
}

/* ---------- binary tree (algorithms / data structures) ---------- */
const TREE_NODES = [
  [0, 1.2], [-1, 0.4], [1, 0.4], [-1.5, -0.4], [-0.5, -0.4], [0.5, -0.4], [1.5, -0.4],
];
const TREE_EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

function TreeGraph({ position, scale = 1, pal }) {
  const geo = useMemo(() => {
    const pts = [];
    TREE_EDGES.forEach(([a, b]) => {
      pts.push(new THREE.Vector3(TREE_NODES[a][0], TREE_NODES[a][1], 0), new THREE.Vector3(TREE_NODES[b][0], TREE_NODES[b][1], 0));
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  return (
    <Floaty position={position} amp={0.25} speed={0.6}>
      <group scale={scale}>
        <lineSegments geometry={geo}>
          <lineBasicMaterial color={pal.rose} transparent opacity={0.7} />
        </lineSegments>
        {TREE_NODES.map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshBasicMaterial color={i === 0 ? pal.glow : pal.isDark ? pal.primary : pal.wine} />
          </mesh>
        ))}
      </group>
    </Floaty>
  );
}

/* ---------- lights ---------- */
function Lights({ pal }) {
  return (
    <>
      <ambientLight intensity={pal.ambient} />
      <directionalLight position={[5, 5, 6]} intensity={2.2} color={pal.primary} />
      <directionalLight position={[-6, -2, 4]} intensity={1.6} color={pal.isDark ? '#c4456f' : '#ffffff'} />
    </>
  );
}

/* ---------- the whole world ---------- */
function World({ pal, lite }) {
  const viewport = useThree((s) => s.viewport);
  const spread = Math.min(1.1, Math.max(0.4, viewport.width / 19));
  const shapes = lite ? SHAPES.filter((_, i) => i % 2 === 0) : SHAPES;
  const glyphs = lite ? GLYPHS.filter((_, i) => i % 2 === 0) : GLYPHS;
  const X = (p) => [p[0] * spread, p[1], p[2]];

  return (
    <>
      <Rig />
      <Lights pal={pal} />
      <Particles count={lite ? 260 : 700} pal={pal} />
      <Network count={lite ? 26 : 52} pal={pal} spread={spread} />

      {shapes.map((s, i) => (
        <Floaty key={i} position={X(s.p)} speed={0.5 + (i % 4) * 0.12}>
          <Shape kind={s.kind} scale={s.s} tone={s.tone} wire={s.wire} pal={pal} />
        </Floaty>
      ))}

      <DatabaseStack position={X([-6.8, -6.3, -3])} scale={0.8} pal={pal} />
      <DatabaseStack position={X([6.8, -19.6, -3])} scale={0.8} pal={pal} />
      <TreeGraph position={X([5.6, -4.6, -3])} scale={1.2} pal={pal} />
      <TreeGraph position={X([-5.6, -13.3, -3])} scale={1.2} pal={pal} />

      {glyphs.map(([text, p, h]) => (
        <Glyph key={text} text={text} position={X(p)} height={h} opacity={pal.isDark ? 0.55 : 0.45} color={pal.glyph} fontPx={96} glow={pal.isDark ? 22 : 0} />
      ))}
      {!lite &&
        SNIPPETS.map(([text, p]) => (
          <Glyph key={text} text={text} position={[p[0] * Math.min(1, spread + 0.1), p[1], p[2]]} height={0.4} opacity={pal.isDark ? 0.34 : 0.3} color={pal.snippet} fontPx={56} weight={500} glow={pal.isDark ? 10 : 0} />
        ))}
    </>
  );
}

export default function Scene3D({ theme, lite }) {
  const pal = palettes[theme] || palettes.dark;
  return (
    <Canvas
      dpr={[1, lite ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 10], fov: 55 }}
      gl={{ alpha: true, antialias: !lite, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <World pal={pal} lite={lite} />
    </Canvas>
  );
}
