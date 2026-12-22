import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const SEGMENT_COUNT = 8;

export function SafetyRing() {
  const groupRef = useRef<THREE.Group>(null);
  const matRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const segments = useMemo(() => {
    const arc = (Math.PI * 2) / SEGMENT_COUNT;
    const gap = 0.14;
    return Array.from({ length: SEGMENT_COUNT }, (_, i) => ({
      id: i,
      rotationZ: i * arc,
      arcLength: arc - gap,
    }));
  }, []);

  const targetColor = useMemo(() => new THREE.Color('#F59E0B'), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { activeChapter, safetyMode, hoveredCluster } = usePortfolioStore.getState();

    const isFocused = activeChapter === 3 || hoveredCluster === 'safety' || safetyMode !== 'idle';

    if (safetyMode === 'block') {
      targetColor.set('#F43F5E');
    } else if (safetyMode === 'allow') {
      targetColor.set('#10E8A0');
    } else {
      targetColor.set('#F59E0B');
    }

    if (groupRef.current) {
      const targetRotSpeed = safetyMode === 'block' ? 0.0 : isFocused ? 0.08 : -0.14;
      groupRef.current.rotation.z += dt * targetRotSpeed;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        isFocused ? Math.PI / 2.25 : Math.PI / 2.8 + Math.sin(t * 0.2) * 0.06,
        dt * 2.5,
      );
      const targetScale = safetyMode === 'block' ? 0.94 : isFocused ? 1.02 : 1.08;
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3);
      groupRef.current.scale.setScalar(s);
    }

    const desiredEmissive =
      safetyMode === 'block'
        ? 1.85 + Math.sin(t * 14) * 0.55
        : safetyMode === 'confirm'
          ? 1.2 + Math.sin(t * 5) * 0.35
          : isFocused
            ? 0.95
            : 0.22;
    const desiredOpacity = isFocused ? 0.88 : 0.32;

    for (const mat of matRefs.current) {
      if (!mat) continue;
      mat.color.lerp(targetColor, dt * 5);
      mat.emissive.lerp(targetColor, dt * 5);
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, desiredEmissive, dt * 5);
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, desiredOpacity, dt * 4);
    }
  });

  return (
    <group ref={groupRef} rotation={[Math.PI / 2.8, 0.2, 0]}>
      {segments.map((seg, idx) => (
        <mesh key={seg.id} rotation={[0, 0, seg.rotationZ]}>
          <torusGeometry args={[2.55, 0.036, 12, 24, seg.arcLength]} />
          <meshStandardMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            color="#F59E0B"
            emissive="#F59E0B"
            emissiveIntensity={0.25}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.32}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
