import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";

type PetalsSceneProps = {
  mobile: boolean;
  reduced: boolean;
  hidden: boolean;
};

const ACCENT = "#B4553C";
const ACCENT_LIGHT = "#D98A72";
const SAGE = "#7C8B6F";

type BloomProps = {
  position: [number, number, number];
  scale: number;
  seed: number;
  color: string;
  speed: number;
};

function Bloom({ position, scale, seed, color, speed }: BloomProps) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    const node = group.current;
    if (!node) return;

    const time = state.clock.getElapsedTime();
    node.rotation.z = Math.sin(time * speed + seed) * 0.12;
    node.rotation.y = Math.sin(time * speed * 0.7 + seed) * 0.28;
    node.position.y = position[1] + Math.sin(time * speed * 1.3 + seed) * 0.14;
  });

  return (
    <group ref={group} position={position} rotation={[0, 0, seed]} scale={scale}>
      {Array.from({ length: 6 }, (_, index) => {
        const angle = (index / 6) * Math.PI * 2;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * 0.58, Math.sin(angle) * 0.58, 0]}
            rotation={[0, 0, angle - Math.PI / 2]}
            scale={[0.34, 0.68, 0.14]}
          >
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial
              color={color}
              roughness={1}
              metalness={0}
              transparent
              opacity={0.42}
              depthWrite={false}
            />
          </mesh>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.26, 16, 12]} />
        <meshStandardMaterial
          color={ACCENT}
          roughness={1}
          metalness={0}
          transparent
          opacity={0.6}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Ring({
  position,
  rotation,
  radius,
  opacity,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  radius: number;
  opacity: number;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    const node = mesh.current;
    if (!node) return;
    node.rotation.z = rotation[2] + state.clock.getElapsedTime() * 0.012;
  });

  return (
    <mesh ref={mesh} position={position} rotation={rotation}>
      <torusGeometry args={[radius, 0.008, 6, 96]} />
      <meshBasicMaterial color={ACCENT} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}

function DemandDriver({ enabled }: { enabled: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!enabled) return;

    const interval = window.setInterval(() => {
      invalidate();
    }, 1000 / 30);

    return () => {
      window.clearInterval(interval);
    };
  }, [enabled, invalidate]);

  return null;
}

export default function PetalsScene({ mobile, reduced, hidden }: PetalsSceneProps) {
  const frameloop = reduced ? "demand" : hidden ? "never" : mobile ? "demand" : "always";

  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.5]}
      frameloop={frameloop}
      camera={{ position: [0, 0, 7.4], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <DemandDriver enabled={mobile && !reduced && !hidden} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 6]} intensity={1.9} />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color={ACCENT_LIGHT} />

      <Bloom
        position={[3.8, 1.5, -0.4]}
        scale={1.15}
        seed={0.6}
        color={ACCENT_LIGHT}
        speed={0.09}
      />
      <Bloom position={[-4.2, -2.1, -1.6]} scale={0.8} seed={2.4} color={SAGE} speed={0.07} />
      <Bloom position={[4.3, -2.5, -1.8]} scale={0.55} seed={4.1} color={ACCENT} speed={0.055} />

      <Ring position={[3.4, -1.9, -1]} rotation={[0.4, -0.2, 0.2]} radius={1.35} opacity={0.22} />
      <Ring
        position={[-3.4, 0.6, -1.4]}
        rotation={[-0.3, 0.4, -0.15]}
        radius={1.9}
        opacity={0.16}
      />
      <Ring position={[0.4, -2.7, -2.4]} rotation={[0.2, 0.1, 0.4]} radius={2.5} opacity={0.12} />
    </Canvas>
  );
}
