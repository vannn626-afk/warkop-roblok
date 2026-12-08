import React from "react";
import { useCurrentFrame } from "remotion";
import { CharacterPreset, HairStyle } from "../seriesBible";

export type FaceMood =
  | "cool"
  | "happy"
  | "sarcastic"
  | "shocked"
  | "panic"
  | "smug"
  | "frozen"
  | "eating";

export type HandProp =
  | "none"
  | "basketball"
  | "nota"
  | "money_100k"
  | "phone_qris";

export type RobloxCharacterProps = {
  preset: CharacterPreset;
  position: [number, number, number];
  rotationY?: number;
  mood: FaceMood;
  isTalking?: boolean;
  isWalking?: boolean;
  seated?: boolean;
  headRotX?: number;
  headRotY?: number;
  leftArmRotX?: number;
  leftArmRotZ?: number;
  rightArmRotX?: number;
  rightArmRotZ?: number;
  bodyRotX?: number;
  bounceY?: number;
  rightProp?: HandProp;
  leftProp?: HandProp;
  paleFreeze?: boolean;
};

const HairMesh: React.FC<{ style: HairStyle; color: string }> = ({ style, color }) => {
  if (style === "comma") {
    return (
      <group>
        <mesh position={[0, 0.5, -0.05]} castShadow>
          <boxGeometry args={[1.22, 0.34, 1.18]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.2, -0.48]} castShadow>
          <boxGeometry args={[1.18, 0.72, 0.3]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh position={[-0.56, 0.28, -0.08]} castShadow>
          <boxGeometry args={[0.18, 0.48, 0.72]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh position={[0.56, 0.28, -0.08]} castShadow>
          <boxGeometry args={[0.18, 0.48, 0.72]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        {/* Layered Comma Bangs */}
        <mesh position={[-0.26, 0.36, 0.52]} rotation={[0.18, 0, -0.25]} castShadow>
          <boxGeometry args={[0.46, 0.28, 0.2]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh position={[0.3, 0.39, 0.5]} rotation={[0.15, 0, 0.22]} castShadow>
          <boxGeometry args={[0.36, 0.22, 0.18]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
      </group>
    );
  }

  if (style === "spiky") {
    return (
      <group>
        <mesh position={[0, 0.48, -0.06]} castShadow>
          <boxGeometry args={[1.18, 0.32, 1.12]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.22, -0.48]} castShadow>
          <boxGeometry args={[1.14, 0.62, 0.26]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
        <mesh position={[-0.3, 0.68, 0.12]} rotation={[0.25, 0, 0.3]} castShadow>
          <boxGeometry args={[0.3, 0.36, 0.32]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
        <mesh position={[0.05, 0.74, 0.22]} rotation={[0.35, 0, -0.1]} castShadow>
          <boxGeometry args={[0.34, 0.4, 0.34]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
        <mesh position={[0.36, 0.66, 0.04]} rotation={[0.2, 0, -0.35]} castShadow>
          <boxGeometry args={[0.28, 0.34, 0.3]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
      </group>
    );
  }

  if (style === "undercut") {
    return (
      <group>
        <mesh position={[0, 0.54, 0.04]} castShadow>
          <boxGeometry args={[1.06, 0.36, 1.16]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.32, -0.48]} castShadow>
          <boxGeometry args={[1.02, 0.46, 0.22]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <mesh position={[0, 0.46, -0.05]} castShadow>
        <cylinderGeometry args={[0.56, 0.58, 0.26, 18]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.2, -0.46]} castShadow>
        <boxGeometry args={[1.06, 0.52, 0.22]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
    </group>
  );
};

const FaceMesh: React.FC<{
  mood: FaceMood;
  isTalking: boolean;
  hasMustache?: boolean;
  hasPlaster?: boolean;
}> = ({ mood, isTalking, hasMustache, hasPlaster }) => {
  const frame = useCurrentFrame();
  const talkOpen = isTalking ? 0.07 + Math.abs(Math.sin(frame * 0.65)) * 0.14 : 0.06;

  return (
    <group position={[0, 0, 0.57]}>
      {/* Eyes */}
      {mood === "shocked" || mood === "panic" || mood === "frozen" ? (
        <>
          <mesh position={[-0.21, 0.1, 0]}>
            <boxGeometry args={[0.22, 0.24, 0.03]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-0.21, 0.1, 0.02]}>
            <boxGeometry args={[0.08, 0.08, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
          <mesh position={[0.21, 0.1, 0]}>
            <boxGeometry args={[0.22, 0.24, 0.03]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.21, 0.1, 0.02]}>
            <boxGeometry args={[0.08, 0.08, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        </>
      ) : mood === "sarcastic" ? (
        <>
          <mesh position={[-0.2, 0.08, 0]}>
            <boxGeometry args={[0.18, 0.08, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
          <mesh position={[0.2, 0.08, 0]}>
            <boxGeometry args={[0.18, 0.08, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        </>
      ) : (
        <>
          <mesh position={[-0.2, 0.1, 0]}>
            <boxGeometry args={[0.13, 0.17, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
          <mesh position={[-0.17, 0.14, 0.02]}>
            <boxGeometry args={[0.04, 0.04, 0.02]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.2, 0.1, 0]}>
            <boxGeometry args={[0.13, 0.17, 0.03]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
          <mesh position={[0.23, 0.14, 0.02]}>
            <boxGeometry args={[0.04, 0.04, 0.02]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </>
      )}

      {/* Eyebrows */}
      <mesh
        position={[-0.21, 0.25, 0.01]}
        rotation={[0, 0, mood === "panic" || mood === "shocked" ? 0.25 : mood === "smug" ? -0.18 : -0.08]}
      >
        <boxGeometry args={[0.22, 0.05, 0.03]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh
        position={[0.21, 0.25, 0.01]}
        rotation={[0, 0, mood === "panic" || mood === "shocked" ? -0.25 : mood === "smug" ? 0.22 : 0.08]}
      >
        <boxGeometry args={[0.22, 0.05, 0.03]} />
        <meshStandardMaterial color="#111827" />
      </mesh>

      {/* Mustache (Bang Jali) */}
      {hasMustache && (
        <mesh position={[0, -0.07, 0.02]}>
          <boxGeometry args={[0.42, 0.09, 0.05]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
      )}

      {/* Cheek Plaster (Bimo) */}
      {hasPlaster && (
        <mesh position={[0.32, -0.08, 0.01]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.2, 0.09, 0.02]} />
          <meshStandardMaterial color="#fde68a" />
        </mesh>
      )}

      {/* Mouth with Lip-Sync */}
      <mesh position={[0, -0.19, 0]}>
        <boxGeometry
          args={[
            mood === "panic" || mood === "eating" ? 0.28 : 0.24,
            mood === "eating"
              ? 0.08 + Math.abs(Math.sin(frame * 0.9)) * 0.18
              : mood === "panic" || mood === "shocked"
              ? 0.22
              : talkOpen,
            0.03,
          ]}
        />
        <meshStandardMaterial color={isTalking || mood === "panic" || mood === "eating" ? "#7f1d1d" : "#111827"} />
      </mesh>
    </group>
  );
};

const HandPropMesh: React.FC<{ prop: HandProp }> = ({ prop }) => {
  if (prop === "basketball") {
    return (
      <group position={[0, -1.45, 0.28]}>
        <mesh castShadow>
          <sphereGeometry args={[0.42, 14, 14]} />
          <meshStandardMaterial color="#ea580c" roughness={0.45} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.42, 0.025, 6, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>
    );
  }
  if (prop === "nota") {
    return (
      <group position={[0, -1.3, 0.42]} rotation={[-0.3, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.72, 0.06]} />
          <meshStandardMaterial color="#fef9c3" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.16, 0.04]}>
          <boxGeometry args={[0.38, 0.07, 0.02]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        <mesh position={[0, -0.02, 0.04]}>
          <boxGeometry args={[0.34, 0.05, 0.02]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      </group>
    );
  }
  if (prop === "money_100k") {
    return (
      <group position={[0, -1.3, 0.5]} rotation={[-0.2, 0.15, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.46, 0.04]} />
          <meshStandardMaterial color="#ef4444" emissive="#b91c1c" emissiveIntensity={0.35} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[0.45, 0.24, 0.02]} />
          <meshStandardMaterial color="#fecaca" />
        </mesh>
      </group>
    );
  }
  if (prop === "phone_qris") {
    return (
      <group position={[0, -1.32, 0.4]} rotation={[-0.4, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.68, 0.06]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[0.3, 0.54, 0.02]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
        </mesh>
      </group>
    );
  }
  return null;
};

export const RobloxCharacter: React.FC<RobloxCharacterProps> = ({
  preset,
  position,
  rotationY = 0,
  mood,
  isTalking = false,
  isWalking = false,
  seated = false,
  headRotX = 0,
  headRotY = 0,
  leftArmRotX = 0,
  leftArmRotZ = 0,
  rightArmRotX = 0,
  rightArmRotZ = 0,
  bodyRotX = 0,
  bounceY = 0,
  rightProp = "none",
  leftProp = "none",
  paleFreeze = false,
}) => {
  const frame = useCurrentFrame();
  const walkSwing = isWalking ? Math.sin(frame * 0.28) * 0.65 : 0;
  const walkBob = isWalking ? Math.abs(Math.sin(frame * 0.28)) * 0.16 : 0;
  const talkHeadBob = isTalking ? Math.sin(frame * 0.42) * 0.06 : 0;

  const skin = paleFreeze ? "#cbd5e1" : preset.skinColor;

  return (
    <group
      position={[position[0], position[1] + bounceY + walkBob, position[2]]}
      rotation={[bodyRotX, rotationY, 0]}
    >
      {/* Torso */}
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1.55, 0.8]} />
        <meshStandardMaterial color={preset.shirtColor} roughness={0.25} />
      </mesh>

      {/* Open Navy Cardigan (Vandi Signature) */}
      {preset.cardiganColor && (
        <group>
          <mesh position={[-0.48, 2.0, 0.04]} castShadow>
            <boxGeometry args={[0.58, 1.58, 0.86]} />
            <meshStandardMaterial color={preset.cardiganColor} roughness={0.35} />
          </mesh>
          <mesh position={[0.48, 2.0, 0.04]} castShadow>
            <boxGeometry args={[0.58, 1.58, 0.86]} />
            <meshStandardMaterial color={preset.cardiganColor} roughness={0.35} />
          </mesh>
          <mesh position={[0, 2.0, -0.34]} castShadow>
            <boxGeometry args={[1.54, 1.58, 0.2]} />
            <meshStandardMaterial color={preset.cardiganColor} roughness={0.35} />
          </mesh>
        </group>
      )}

      {/* Backpack (Vandi) */}
      {preset.hasBackpack && (
        <mesh position={[0, 2.05, -0.62]} castShadow>
          <boxGeometry args={[1.12, 1.25, 0.45]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
      )}

      {/* Warkop Apron (Bang Jali) */}
      {preset.hasApron && (
        <group>
          <mesh position={[0, 1.65, 0.43]} castShadow>
            <boxGeometry args={[1.28, 1.45, 0.06]} />
            <meshStandardMaterial color="#92400e" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.45, 0.47]}>
            <boxGeometry args={[0.68, 0.36, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* School Tie */}
      {preset.tieColor && (
        <mesh
          position={[preset.tieSkewed ? 0.08 : 0, 1.98, 0.43]}
          rotation={[0, 0, preset.tieSkewed ? 0.16 : 0]}
          castShadow
        >
          <boxGeometry args={[0.2, 0.92, 0.05]} />
          <meshStandardMaterial color={preset.tieColor} roughness={0.3} />
        </mesh>
      )}

      {/* Neck Headphones (Raka Signature) */}
      {preset.hasNeckHeadphones && (
        <group position={[0, 2.75, 0.05]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.56, 0.08, 8, 16]} />
            <meshStandardMaterial color="#111827" roughness={0.3} />
          </mesh>
          <mesh position={[-0.45, -0.05, 0.38]}>
            <boxGeometry args={[0.22, 0.34, 0.24]} />
            <meshStandardMaterial color="#10b981" roughness={0.25} />
          </mesh>
          <mesh position={[0.45, -0.05, 0.38]}>
            <boxGeometry args={[0.22, 0.34, 0.24]} />
            <meshStandardMaterial color="#10b981" roughness={0.25} />
          </mesh>
        </group>
      )}

      {/* Head */}
      <group position={[0, 3.38, 0]} rotation={[headRotX + talkHeadBob, headRotY, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.56, 0.56, 1.02, 20]} />
          <meshStandardMaterial color={skin} roughness={0.28} />
        </mesh>
        <HairMesh style={preset.hairStyle} color={preset.hairColor} />
        <FaceMesh
          mood={mood}
          isTalking={isTalking}
          hasMustache={preset.hasMustache}
          hasPlaster={preset.hasPlaster}
        />
      </group>

      {/* Left Arm */}
      <group
        position={[-1.08, 2.55, 0]}
        rotation={[leftArmRotX + walkSwing, 0, leftArmRotZ]}
      >
        <mesh position={[0, -0.58, 0]} castShadow>
          <boxGeometry args={[0.58, 1.48, 0.58]} />
          <meshStandardMaterial
            color={preset.cardiganColor ?? preset.shirtColor}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, -1.25, 0]} castShadow>
          <boxGeometry args={[0.56, 0.32, 0.56]} />
          <meshStandardMaterial color={skin} roughness={0.3} />
        </mesh>
        {preset.hasWatch && (
          <mesh position={[0, -1.06, 0]}>
            <boxGeometry args={[0.62, 0.14, 0.62]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
          </mesh>
        )}
        <HandPropMesh prop={leftProp} />
      </group>

      {/* Right Arm */}
      <group
        position={[1.08, 2.55, 0]}
        rotation={[rightArmRotX - walkSwing, 0, rightArmRotZ]}
      >
        <mesh position={[0, -0.58, 0]} castShadow>
          <boxGeometry args={[0.58, 1.48, 0.58]} />
          <meshStandardMaterial
            color={preset.cardiganColor ?? preset.shirtColor}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, -1.25, 0]} castShadow>
          <boxGeometry args={[0.56, 0.32, 0.56]} />
          <meshStandardMaterial color={skin} roughness={0.3} />
        </mesh>
        <HandPropMesh prop={rightProp} />
      </group>

      {/* Legs */}
      <group
        position={[-0.38, 1.2, 0]}
        rotation={[seated ? -Math.PI / 2 : -walkSwing, 0, 0]}
      >
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 1.35, 0.68]} />
          <meshStandardMaterial color={preset.pantsColor} roughness={0.32} />
        </mesh>
      </group>
      <group
        position={[0.38, 1.2, 0]}
        rotation={[seated ? -Math.PI / 2 : walkSwing, 0, 0]}
      >
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 1.35, 0.68]} />
          <meshStandardMaterial color={preset.pantsColor} roughness={0.32} />
        </mesh>
      </group>
    </group>
  );
};
