import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.8);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.9);
    float alpha = fresnel * 0.65 * pulse * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function OrchestratorCore() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#10E8A0') },
      uIntensity: { value: 1.0 },
    }),
    [],
  );

  const targetColor = useMemo(() => new THREE.Color('#10E8A0'), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { activeChapter, safetyMode, contactPulseTimestamp } = usePortfolioStore.getState();

    const typingAge = (Date.now() - contactPulseTimestamp) / 1000;
    const isTyping = typingAge < 1.2;

    // Color responds smoothly to chapter & safety state
    if (safetyMode === 'block') {
      targetColor.set('#F43F5E');
    } else if (safetyMode === 'confirm' || activeChapter === 3) {
      targetColor.set('#F59E0B');
    } else if (activeChapter === 2) {
      targetColor.set('#38BDF8');
    } else {
      targetColor.set('#10E8A0');
    }

    shaderUniforms.uTime.value = t;
    shaderUniforms.uColor.value.lerp(targetColor, dt * 4);
    const desiredIntensity = isTyping ? 1.85 : activeChapter === 4 ? 0.45 : 1.05;
    shaderUniforms.uIntensity.value = THREE.MathUtils.lerp(
      shaderUniforms.uIntensity.value,
      desiredIntensity,
      dt * 4,
    );

    if (groupRef.current) {
      const targetScale =
        activeChapter === 1 ? 1.08 : activeChapter === 4 ? 0.85 : activeChapter === 5 ? 0.92 : 1.0;
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 2.5);
      groupRef.current.scale.setScalar(s);
      groupRef.current.rotation.y += dt * (isTyping ? 0.55 : 0.16);
      groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.1;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
      outerRingRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.2) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= dt * 0.28;
      innerRingRef.current.rotation.z = Math.cos(t * 0.3) * 0.15;
    }

    if (innerCoreRef.current) {
      const beat = isTyping
        ? 1 + Math.sin(t * 14) * 0.11
        : 1 + Math.sin(t * 1.8) * 0.045;
      innerCoreRef.current.scale.setScalar(beat);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central dark obsidian glass icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial
          color="#0D1117"
          metalness={0.82}
          roughness={0.22}
          clearcoat={0.75}
          clearcoatRoughness={0.18}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Architectural wireframe lattice */}
      <mesh scale={1.07}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#10E8A0" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Fresnel outer halo */}
      <mesh scale={1.24}>
        <icosahedronGeometry args={[1.05, 2]} />
        <shaderMaterial
          vertexShader={FRESNEL_VERTEX}
          fragmentShader={FRESNEL_FRAGMENT}
          uniforms={shaderUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Glowing inner pulse core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#10E8A0"
          emissive="#10E8A0"
          emissiveIntensity={1.6}
          toneMapped={false}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Brushed metallic gyroscopic rings */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.78, 0.022, 16, 96]} />
        <meshStandardMaterial color="#8A94A6" metalness={0.92} roughness={0.28} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.46, 0.016, 12, 72]} />
        <meshStandardMaterial color="#38BDF8" metalness={0.7} roughness={0.32} emissive="#38BDF8" emissiveIntensity={0.28} />
      </mesh>
    </group>
  );
}
