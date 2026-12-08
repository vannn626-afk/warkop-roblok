import React from "react";

export const SchoolCourtEnv: React.FC = () => {
  return (
    <group>
      {/* Roblox Baseplate Outer Yard */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <boxGeometry args={[36, 0.5, 36]} />
        <meshStandardMaterial color="#334155" roughness={0.4} />
      </mesh>

      {/* Painted Basketball Court */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[18, 0.12, 16]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.35} />
      </mesh>
      {/* Court White Lines */}
      <mesh position={[0, -0.01, -7.8]}>
        <boxGeometry args={[17.8, 0.02, 0.22]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, -0.01, 7.8]}>
        <boxGeometry args={[17.8, 0.02, 0.22]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, -0.01, -4.5]}>
        <boxGeometry args={[6.2, 0.02, 6.4]} />
        <meshStandardMaterial color="#ea580c" roughness={0.4} />
      </mesh>

      {/* Basketball Hoop */}
      <group position={[0, 0, -7.5]}>
        <mesh position={[0, 3.8, -0.5]} castShadow>
          <boxGeometry args={[0.45, 7.6, 0.45]} />
          <meshStandardMaterial color="#1e293b" metalness={0.4} />
        </mesh>
        <mesh position={[0, 6.9, 0.25]} castShadow>
          <boxGeometry args={[0.35, 0.35, 1.4]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 6.8, 1.0]} castShadow>
          <boxGeometry args={[3.4, 2.2, 0.16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} />
        </mesh>
        <mesh position={[0, 6.4, 1.1]}>
          <boxGeometry args={[1.1, 0.85, 0.04]} />
          <meshStandardMaterial color="#ef4444" wireframe />
        </mesh>
        <mesh position={[0, 5.95, 1.55]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.07, 8, 16]} />
          <meshStandardMaterial color="#f97316" metalness={0.3} />
        </mesh>
      </group>

      {/* Background School Building Wall */}
      <group position={[0, 0, -12.5]}>
        <mesh position={[0, 5, 0]} receiveShadow>
          <boxGeometry args={[30, 10, 1.2]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.4} />
        </mesh>
        {[-9, -4.5, 4.5, 9].map((wx, i) => (
          <mesh key={i} position={[wx, 5.8, 0.65]}>
            <boxGeometry args={[2.6, 2.4, 0.12]} />
            <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>

      {/* Blocky Roblox Trees */}
      {[-11.5, 11.5].map((tx, idx) => (
        <group key={idx} position={[tx, 0, -6.5]}>
          <mesh position={[0, 2.2, 0]} castShadow>
            <boxGeometry args={[1.1, 4.4, 1.1]} />
            <meshStandardMaterial color="#78350f" roughness={0.6} />
          </mesh>
          <mesh position={[0, 5.2, 0]} castShadow>
            <boxGeometry args={[3.8, 3.2, 3.8]} />
            <meshStandardMaterial color="#15803d" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
