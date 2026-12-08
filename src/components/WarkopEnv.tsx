import React from "react";
import { useCurrentFrame } from "remotion";

export const WarkopEnv: React.FC<{
  tahuRemaining: number;
  isCourtroom: boolean;
  openCashierDrawer: boolean;
}> = ({ tahuRemaining, isCourtroom, openCashierDrawer }) => {
  const frame = useCurrentFrame();
  const lampSway = Math.sin(frame * 0.04) * 0.05;

  return (
    <group>
      {/* Street Ground */}
      <mesh position={[0, -0.3, 0]} receiveShadow>
        <boxGeometry args={[34, 0.5, 34]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>

      {/* Wooden Warkop Deck Floor */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[18, 0.16, 14]} />
        <meshStandardMaterial color="#78350f" roughness={0.45} />
      </mesh>

      {/* Back Stall Wall */}
      <mesh position={[0, 4.2, -6.5]} receiveShadow>
        <boxGeometry args={[18, 8.4, 0.5]} />
        <meshStandardMaterial color="#fef08a" roughness={0.4} />
      </mesh>
      {/* Red Lower Wainscot */}
      <mesh position={[0, 1.2, -6.2]}>
        <boxGeometry args={[18, 2.4, 0.12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>

      {/* Iconic Warkop Yellow-Red Banner Awning */}
      <mesh position={[0, 7.6, -2.5]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[18.5, 0.25, 8.5]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>
      <mesh position={[0, 6.7, 1.65]}>
        <boxGeometry args={[14.5, 1.3, 0.2]} />
        <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.25} />
      </mesh>
      {/* Support Pillars */}
      {[-8.4, 8.4].map((px, i) => (
        <mesh key={i} position={[px, 3.8, 1.4]} castShadow>
          <boxGeometry args={[0.45, 7.6, 0.45]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
      ))}

      {/* Hanging Instant Noodle Packets on Back Wall */}
      {[-5.5, -4.3, -3.1, -1.9, -0.7].map((nx, i) => (
        <mesh key={i} position={[nx, 5.2, -6.1]}>
          <boxGeometry args={[0.85, 1.1, 0.18]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#ef4444" : "#f59e0b"} roughness={0.3} />
        </mesh>
      ))}

      {/* Cashier Counter & Cash Drawer (Right Back) */}
      <group position={[5.2, 0, -4.2]}>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 2.8, 1.8]} />
          <meshStandardMaterial color="#92400e" roughness={0.35} />
        </mesh>
        {/* Cash Register Box */}
        <mesh position={[0, 3.05, 0]} castShadow>
          <boxGeometry args={[1.6, 0.6, 1.1]} />
          <meshStandardMaterial color="#334155" roughness={0.25} />
        </mesh>
        {/* Open Cash Drawer with Bills */}
        <group position={[0, 2.85, openCashierDrawer ? 0.72 : 0.12]}>
          <mesh>
            <boxGeometry args={[1.4, 0.24, 0.9]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[-0.35, 0.14, 0]}>
            <boxGeometry args={[0.45, 0.08, 0.65]} />
            <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={openCashierDrawer ? 0.6 : 0} />
          </mesh>
          <mesh position={[0.32, 0.14, 0]}>
            <boxGeometry args={[0.45, 0.08, 0.65]} />
            <meshStandardMaterial color="#3b82f6" emissive="#2563eb" emissiveIntensity={openCashierDrawer ? 0.6 : 0} />
          </mesh>
        </group>
      </group>

      {/* Warm Hanging Warkop Bulb Lamp */}
      <group position={[0, 7.2, 0.8]} rotation={[0, 0, lampSway]}>
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 8]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, -1.5, 0]}>
          <sphereGeometry args={[0.32, 12, 12]} />
          <meshStandardMaterial
            color={isCourtroom ? "#fecaca" : "#fef08a"}
            emissive={isCourtroom ? "#ef4444" : "#facc15"}
            emissiveIntensity={2.0}
          />
        </mesh>
        <pointLight
          position={[0, -1.9, 0]}
          color={isCourtroom ? "#f87171" : "#fde047"}
          intensity={isCourtroom ? 18 : 14}
          distance={20}
        />
      </group>

      {/* Main Long Warkop Table */}
      <group position={[0, 0, 1.2]}>
        <mesh position={[0, 1.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.6, 0.25, 2.4]} />
          <meshStandardMaterial color="#b45309" roughness={0.3} />
        </mesh>
        <mesh position={[-4.2, 0.95, 0]} castShadow>
          <boxGeometry args={[0.35, 1.9, 2.0]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
        <mesh position={[4.2, 0.95, 0]} castShadow>
          <boxGeometry args={[0.35, 1.9, 2.0]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>

        {/* 3 Glasses of Es Teh */}
        {[-3.2, 0.2, 3.2].map((gx, i) => (
          <group key={i} position={[gx, 2.38, 0.35]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.2, 0.62, 12]} />
              <meshStandardMaterial color="#d97706" transparent opacity={0.85} roughness={0.15} />
            </mesh>
            <mesh position={[0.08, 0.36, 0]} rotation={[0, 0, -0.22]}>
              <cylinderGeometry args={[0.03, 0.03, 0.48, 6]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
          </group>
        ))}

        {/* 2 Bowls of Mie Instan */}
        {[-2.1, 1.4].map((mx, i) => (
          <group key={i} position={[mx, 2.25, -0.25]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.56, 0.36, 0.36, 14]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.14, 0]}>
              <cylinderGeometry args={[0.48, 0.48, 0.08, 12]} />
              <meshStandardMaterial color="#facc15" roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Plate of Gorengan Tahu Isi (Disappears as Bimo eats!) */}
        <group position={[-0.5, 2.12, 0.1]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[0.72, 0.56, 0.1, 16]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.2} />
          </mesh>
          {[
            [-0.25, 0.14, -0.15],
            [0.22, 0.14, -0.15],
            [-0.18, 0.14, 0.22],
            [0.24, 0.14, 0.18],
            [0, 0.34, 0],
          ]
            .slice(0, tahuRemaining)
            .map(([tx, ty, tz], idx) => (
              <mesh key={idx} position={[tx, ty, tz]} castShadow>
                <boxGeometry args={[0.36, 0.22, 0.32]} />
                <meshStandardMaterial color="#d97706" roughness={0.65} />
              </mesh>
            ))}
        </group>
      </group>

      {/* Long Wooden Bench for Vandi, Bimo, Raka */}
      <group position={[0, 0, 3.35]}>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[10.4, 0.22, 1.25]} />
          <meshStandardMaterial color="#92400e" roughness={0.35} />
        </mesh>
        <mesh position={[-4.5, 0.5, 0]}>
          <boxGeometry args={[0.3, 1.0, 1.0]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        <mesh position={[4.5, 0.5, 0]}>
          <boxGeometry args={[0.3, 1.0, 1.0]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
      </group>
    </group>
  );
};
