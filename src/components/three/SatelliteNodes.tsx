import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FLAGSHIP_PROJECTS, type AccentColor, type FlagshipProject } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const ACCENT_HEX: Record<AccentColor, string> = {
  signal: '#10E8A0',
  cyan: '#38BDF8',
  amber: '#F59E0B',
  danger: '#F43F5E',
};

interface NodeSplineProps {
  project: FlagshipProject;
  index: number;
}

function NodeWithSpline({ project, index }: NodeSplineProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const lineMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const hex = ACCENT_HEX[project.accent];

  const { curve, tubeGeo } = useMemo(() => {
    const end = new THREE.Vector3(...project.nodePosition);
    const mid = end.clone().multiplyScalar(0.52);
    mid.y += index % 2 === 0 ? 0.65 : -0.55;
    mid.z += 0.45;
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, end]);
    const g = new THREE.TubeGeometry(c, 36, 0.014, 8, false);
    return { curve: c, tubeGeo: g };
  }, [project.nodePosition, index]);

  const tempPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { hoveredProjectId, selectedProject, activeChapter } = usePortfolioStore.getState();

    const isHighlighted =
      hoveredProjectId === project.id || selectedProject?.id === project.id;
    const inFlagshipChapter = activeChapter === 2;

    // Gentle floating motion on the node
    const floatY = Math.sin(t * 1.15 + index * 1.2) * 0.14;
    if (meshRef.current) {
      meshRef.current.position.set(
        project.nodePosition[0],
        project.nodePosition[1] + floatY,
        project.nodePosition[2],
      );
      meshRef.current.rotation.y += dt * (isHighlighted ? 1.4 : 0.45);
      meshRef.current.rotation.x += dt * (isHighlighted ? 0.8 : 0.25);

      const targetScale = isHighlighted ? 1.38 : inFlagshipChapter ? 1.12 : 0.88;
      const s = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, dt * 5);
      meshRef.current.scale.setScalar(s);
    }

    if (matRef.current) {
      const targetEmissive = isHighlighted ? 1.4 : inFlagshipChapter ? 0.65 : 0.3;
      matRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        matRef.current.emissiveIntensity,
        targetEmissive,
        dt * 5,
      );
    }

    if (lineMatRef.current) {
      const targetOpacity = isHighlighted ? 0.85 : inFlagshipChapter ? 0.35 : 0.14;
      lineMatRef.current.opacity = THREE.MathUtils.lerp(
        lineMatRef.current.opacity,
        targetOpacity,
        dt * 5,
      );
    }

    // Traveling light packet along spline
    if (packetRef.current) {
      const speed = isHighlighted ? 0.65 : 0.26;
      const progress = (t * speed + index * 0.17) % 1;
      curve.getPointAt(progress, tempPos);
      packetRef.current.position.copy(tempPos);
      const ps = isHighlighted ? 1.45 : 0.85;
      packetRef.current.scale.setScalar(ps);
    }
  });

  return (
    <group>
      {/* Spline data conduit */}
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          ref={lineMatRef}
          color={hex}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>

      {/* Moving light packet */}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color={hex} toneMapped={false} />
      </mesh>

      {/* Orbiting prism node */}
      <mesh
        ref={meshRef}
        position={project.nodePosition}
        onPointerOver={(e) => {
          e.stopPropagation();
          usePortfolioStore.getState().setHoveredProjectId(project.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          usePortfolioStore.getState().setHoveredProjectId(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          usePortfolioStore.getState().setSelectedProject(project);
        }}
      >
        <octahedronGeometry args={[0.26, 0]} />
        <meshPhysicalMaterial
          ref={matRef}
          color="#10151E"
          emissive={hex}
          emissiveIntensity={0.35}
          metalness={0.75}
          roughness={0.18}
          clearcoat={0.9}
          transparent
          opacity={0.92}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

const CLUSTER_POSITIONS: Record<'agents' | 'rag' | 'mcp' | 'safety', [number, number, number]> = {
  agents: [-2.1, 1.9, -1.3],
  rag: [2.2, 1.85, -1.3],
  mcp: [-2.05, -1.75, -1.1],
  safety: [2.15, -1.7, -1.1],
};

function CapabilityClusters() {
  const refs = useRef<Record<string, THREE.Mesh | null>>({});

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { hoveredCluster, activeChapter } = usePortfolioStore.getState();

    (Object.keys(CLUSTER_POSITIONS) as Array<keyof typeof CLUSTER_POSITIONS>).forEach(
      (key, idx) => {
        const mesh = refs.current[key];
        if (!mesh) return;
        const active = hoveredCluster === key;
        const show = activeChapter === 1 || active;
        const targetScale = active ? 1.55 : show ? 0.95 : 0.42;
        mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, dt * 4));
        mesh.rotation.y += dt * 0.6;
        mesh.position.y = CLUSTER_POSITIONS[key][1] + Math.sin(t + idx) * 0.12;
      },
    );
  });

  const colorMap: Record<keyof typeof CLUSTER_POSITIONS, string> = {
    agents: '#10E8A0',
    rag: '#38BDF8',
    mcp: '#38BDF8',
    safety: '#F59E0B',
  };

  return (
    <group>
      {(Object.keys(CLUSTER_POSITIONS) as Array<keyof typeof CLUSTER_POSITIONS>).map((key) => (
        <mesh
          key={key}
          ref={(el) => {
            refs.current[key] = el;
          }}
          position={CLUSTER_POSITIONS[key]}
        >
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial
            color="#0E1116"
            emissive={colorMap[key]}
            emissiveIntensity={0.85}
            metalness={0.8}
            roughness={0.25}
            wireframe={false}
          />
        </mesh>
      ))}
    </group>
  );
}

interface DustProps {
  count: number;
}

function AmbientParticles({ count }: DustProps) {
  const instRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = 3.6 + Math.random() * 9.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        return {
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta) * 0.72,
          z: r * Math.cos(phi) - 1.5,
          scale: 0.015 + Math.random() * 0.025,
          speed: 0.15 + Math.random() * 0.4,
          phase: i * 0.37,
        };
      }),
    [count],
  );

  useFrame((state) => {
    const mesh = instRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      dummy.position.set(
        p.x + Math.sin(t * p.speed + p.phase) * 0.12,
        p.y + Math.cos(t * p.speed + p.phase) * 0.12,
        p.z,
      );
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={instRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#94A3B8" transparent opacity={0.32} />
    </instancedMesh>
  );
}

export function SatelliteNodes({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      {FLAGSHIP_PROJECTS.map((project, index) => (
        <NodeWithSpline key={project.id} project={project} index={index} />
      ))}
      <CapabilityClusters />
      <AmbientParticles count={isMobile ? 48 : 165} />
    </group>
  );
}
