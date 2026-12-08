import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const SparkleAura: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={position}>
      {[0, 1, 2, 3].map((i) => {
        const angle = frame * 0.08 + (i * Math.PI) / 2;
        const r = 1.45;
        const y = Math.sin(frame * 0.12 + i * 1.4) * 0.65 + 0.5;
        const s = 0.22 + 0.1 * Math.sin(frame * 0.3 + i);
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            rotation={[frame * 0.1, frame * 0.12, 0]}
            scale={[s, s, s]}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={1.2} />
          </mesh>
        );
      })}
    </group>
  );
};

export const GeniusMathOrbit: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={position}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = frame * 0.09 + (i * Math.PI) / 3;
        const r = 1.55 + (i % 2) * 0.35;
        const y = 0.4 + Math.sin(frame * 0.14 + i) * 0.45;
        return (
          <group
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            rotation={[0, -angle, frame * 0.08]}
          >
            <mesh>
              <boxGeometry args={[0.36, 0.36, 0.12]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#38bdf8" : "#facc15"}
                emissive={i % 2 === 0 ? "#0284c7" : "#ca8a04"}
                emissiveIntensity={1.1}
              />
            </mesh>
          </group>
        );
      })}
      <mesh rotation={[Math.PI / 2, 0, frame * 0.05]} position={[0, 0.45, 0]}>
        <torusGeometry args={[1.55, 0.04, 8, 28]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
};

export const SweatDrops: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={position}>
      {[0, 1, 2].map((i) => {
        const cycle = (frame + i * 10) % 28;
        const dropY = interpolate(cycle, [0, 28], [0.55, -0.95]);
        const spreadX = (i - 1) * 0.5;
        const scale = interpolate(cycle, [0, 7, 25, 28], [0.2, 1, 0.7, 0.05]);
        return (
          <mesh key={i} position={[spreadX, dropY, 0.45]} scale={[scale, scale * 1.4, scale]}>
            <boxGeometry args={[0.18, 0.18, 0.18]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
};

export const ExclamationPop: React.FC<{
  position: [number, number, number];
  active: boolean;
}> = ({ position, active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;
  const bob = Math.sin(frame * 0.45) * 0.18;

  return (
    <group position={[position[0], position[1] + bob, position[2]]}>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.26, 0.72, 0.26]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
};
