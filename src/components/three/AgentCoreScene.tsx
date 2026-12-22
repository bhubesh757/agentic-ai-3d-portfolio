import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';
import { OrchestratorCore } from './OrchestratorCore';
import { SafetyRing } from './SafetyRing';
import { SatelliteNodes } from './SatelliteNodes';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const CHAPTER_CAMERA_TARGETS: Array<{ pos: [number, number, number]; look: [number, number, number] }> = [
  { pos: [0.9, 0.45, 7.6], look: [0.0, 0.0, 0] },      // 01 Hero wide shot
  { pos: [-2.1, 0.75, 6.8], look: [0.3, 0.1, 0] },     // 02 Services orbit pan
  { pos: [0.0, 0.15, 5.85], look: [0.0, -0.15, 0] },   // 03 Flagship constellation fly-in
  { pos: [1.65, 1.35, 5.5], look: [0.0, -0.1, 0] },    // 04 Safety / HITL ring close-up
  { pos: [0.0, 0.9, 9.8], look: [0.0, 0.0, 0] },       // 05 Calm pulled-back backdrop for Archive
  { pos: [0.0, 0.1, 5.2], look: [0.0, 0.0, 0] },       // 06 Contact Signal Beacon
];

function ScrollCameraRig({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(0.9, 0.45, 7.6), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { activeChapter, contactPulseTimestamp } = usePortfolioStore.getState();
    const target = CHAPTER_CAMERA_TARGETS[activeChapter] ?? CHAPTER_CAMERA_TARGETS[0];

    const parallaxX = isMobile ? 0 : mouse.current.x * 0.48;
    const parallaxY = isMobile ? 0 : -mouse.current.y * 0.28;
    const zOffset = isMobile ? 2.1 : 0;

    const typingAge = (Date.now() - contactPulseTimestamp) / 1000;
    const pulseZoom = typingAge < 1.2 ? -0.35 : 0;

    desiredPos.set(
      target.pos[0] + parallaxX,
      target.pos[1] + parallaxY,
      target.pos[2] + zOffset + pulseZoom,
    );
    desiredLook.set(target.look[0] + parallaxX * 0.25, target.look[1], target.look[2]);

    camera.position.lerp(desiredPos, dt * 2.2);
    currentLook.current.lerp(desiredLook, dt * 2.5);
    camera.lookAt(currentLook.current);
  });

  return null;
}

export default function AgentCoreScene() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  );
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const onVis = () => setTabVisible(!document.hidden);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0.9, 0.45, 7.6], fov: 44, near: 0.1, far: 60 }}
        frameloop={tabVisible ? 'always' : 'demand'}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="pointer-events-auto"
      >
        <color attach="background" args={['#07080A']} />
        <fog attach="fog" args={['#07080A', 9.5, 22]} />

        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 8, 5]} intensity={1.35} color="#E2E8F0" />
        <pointLight position={[-5, 3, 4]} intensity={1.6} color="#10E8A0" distance={16} />
        <pointLight position={[5, -3, 3]} intensity={1.2} color="#38BDF8" distance={14} />

        <ScrollCameraRig isMobile={isMobile} />
        <OrchestratorCore />
        <SafetyRing />
        <SatelliteNodes isMobile={isMobile} />

        {!isMobile && (
          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.92}
              intensity={0.38}
              radius={0.55}
            />
          </EffectComposer>
        )}
      </Canvas>

      {/* Atmospheric vignette keeping typography crisp */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(7,8,10,0.12) 0%, rgba(7,8,10,0.68) 72%, rgba(7,8,10,0.92) 100%)',
        }}
      />
    </div>
  );
}
