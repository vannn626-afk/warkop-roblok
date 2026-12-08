import React, { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CHARACTERS } from "./seriesBible";
import { getActiveSegment, ScenePhase } from "./timeline";
import { FaceMood, RobloxCharacter } from "./components/RobloxCharacter";
import { SchoolCourtEnv } from "./components/SchoolCourtEnv";
import { WarkopEnv } from "./components/WarkopEnv";
import {
  ExclamationPop,
  GeniusMathOrbit,
  SparkleAura,
  SweatDrops,
} from "./components/EpisodeVFX";
import { ShortsOverlay } from "./components/ShortsOverlay";

const CameraRig: React.FC<{ scene: ScenePhase; frame: number }> = ({ scene, frame }) => {
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    let camX = 8;
    let camY = 6;
    let camZ = 12;
    let lookX = 0;
    let lookY = 2.6;
    let lookZ = 0;

    if (scene === "hook_court") {
      const a = interpolate(frame, [0, 240], [-0.4, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camX = Math.sin(a) * 13;
      camZ = Math.cos(a) * 13;
      camY = 6.2;
      lookY = 2.8;
    } else if (scene === "vandi_intro" || scene === "vandi_hero") {
      const a = interpolate(frame, [240, 490], [0.35, -0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camX = Math.sin(a) * 7.5;
      camZ = Math.cos(a) * 7.5;
      camY = 4.2;
      lookX = 0;
      lookY = 3.0;
      lookZ = 0;
    } else if (scene === "friends_intro") {
      camX = 4.2;
      camY = 4.6;
      camZ = 8.8;
      lookX = 2.8;
      lookY = 2.8;
      lookZ = 1.6;
    } else if (scene === "dlg_bimo_1" || scene === "dlg_bimo_2") {
      camX = 0.8;
      camY = 4.2;
      camZ = 7.4;
      lookX = 2.4;
      lookY = 3.1;
      lookZ = 1.6;
    } else if (scene === "dlg_raka_1") {
      camX = 2.4;
      camY = 4.2;
      camZ = 7.8;
      lookX = 4.2;
      lookY = 3.1;
      lookZ = 2.2;
    } else if (scene === "dlg_vandi_1") {
      camX = 3.8;
      camY = 4.3;
      camZ = 6.8;
      lookX = -0.2;
      lookY = 3.1;
      lookZ = 0.2;
    } else if (scene === "warkop_transition" || scene === "warkop_feast") {
      camX = interpolate(frame, [950, 1450], [-8.5, 6.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      camY = 6.2;
      camZ = 11.2;
      lookX = 0;
      lookY = 2.6;
      lookZ = 1.5;
    } else if (scene === "bill_arrive" || scene === "bill_drop") {
      camX = -4.2;
      camY = 4.6;
      camZ = 6.8;
      lookX = 1.5;
      lookY = 3.1;
      lookZ = -1.2;
      if (scene === "bill_drop") {
        camX += (random(`bdx-${frame}`) - 0.5) * 0.6;
        camY += (random(`bdy-${frame}`) - 0.5) * 0.6;
      }
    } else if (scene === "courtroom") {
      camX = 0;
      camY = 7.5;
      camZ = 12.2;
      lookX = 0;
      lookY = 2.6;
      lookZ = 1.5;
      camX += (random(`crx-${frame}`) - 0.5) * 0.45;
    } else if (scene === "raka_100k") {
      camX = 3.2;
      camY = 4.4;
      camZ = 8.4;
      lookX = 3.2;
      lookY = 3.0;
      lookZ = 3.0;
    } else if (scene === "bimo_oscar") {
      camX = -3.4;
      camY = 4.4;
      camZ = 8.4;
      lookX = -3.2;
      lookY = 3.0;
      lookZ = 3.0;
    } else if (scene === "vandi_genius_start" || scene === "vandi_skak_raka") {
      camX = 0.4;
      camY = 4.3;
      camZ = 7.8;
      lookX = 0;
      lookY = 3.2;
      lookZ = 3.0;
    } else if (scene === "vandi_cashier") {
      camX = 4.8;
      camY = 4.6;
      camZ = 1.2;
      lookX = 5.2;
      lookY = 2.8;
      lookZ = -4.2;
    } else if (scene === "vandi_skak_bimo") {
      camX = -1.8;
      camY = 4.3;
      camZ = 8.2;
      lookX = -1.6;
      lookY = 3.1;
      lookZ = 3.0;
    } else if (scene === "freeze_oof" || scene === "raka_mutter") {
      camX = scene === "raka_mutter" ? 3.0 : 0;
      camY = 5.2;
      camZ = 10.5;
      lookX = scene === "raka_mutter" ? 3.2 : 0;
      lookY = 3.0;
      lookZ = 3.0;
    } else {
      camX = Math.sin(frame * 0.015) * 10;
      camY = 6.8;
      camZ = 12.5;
      lookX = 0;
      lookY = 2.8;
      lookZ = 1.5;
    }

    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
  }, [scene, frame, camera]);

  return null;
};

export const Ep2WarkopScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const segment = getActiveSegment(frame);
  const { location, scene, speaker } = segment;

  const isCourtroom =
    scene === "courtroom" || scene === "raka_100k" || scene === "bimo_oscar";
  const isGeniusMode =
    scene === "vandi_genius_start" ||
    scene === "vandi_skak_raka" ||
    scene === "vandi_cashier" ||
    scene === "vandi_skak_bimo";
  const isFrozen = scene === "freeze_oof" || scene === "raka_mutter";

  // Location 1: School Court Choreography
  const bimoWalkX = interpolate(frame, [420, 560], [8.5, 2.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rakaWalkX = interpolate(frame, [420, 560], [10.2, 4.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const friendsWalking = frame >= 420 && frame < 560;
  const dribbleBounce = frame < 440 ? Math.abs(Math.sin(frame * 0.25)) * 0.45 : 0;

  // Location 2: Warkop Choreography
  const tahuRemaining =
    scene === "warkop_transition"
      ? 5
      : scene === "warkop_feast"
      ? Math.max(0, 5 - Math.floor((frame - segment.start) / 38))
      : 0;

  const bangJaliX = interpolate(frame, [1320, 1460], [5.2, 1.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bangJaliZ = interpolate(frame, [1320, 1460], [-3.8, -1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bangJaliWalking = frame >= 1320 && frame < 1460;

  const bimoPatArm =
    scene === "bimo_oscar" ? -0.8 + Math.sin(frame * 0.95) * 0.65 : -0.35;
  const bimoEatArm =
    scene === "warkop_feast" ? -1.2 + Math.sin(frame * 0.75) * 0.55 : bimoPatArm;

  const vandiMood: FaceMood = isGeniusMode
    ? "smug"
    : scene === "vandi_hero"
    ? "cool"
    : "happy";
  const bimoMood: FaceMood = isFrozen
    ? "frozen"
    : scene === "bimo_oscar" || scene === "vandi_skak_bimo"
    ? "panic"
    : scene === "warkop_feast"
    ? "eating"
    : scene === "bill_drop" || scene === "courtroom"
    ? "shocked"
    : "happy";
  const rakaMood: FaceMood = isFrozen
    ? "frozen"
    : scene === "vandi_skak_raka" || scene === "courtroom"
    ? "shocked"
    : "sarcastic";

  return (
    <AbsoluteFill
      style={{
        backgroundColor:
          location === "court"
            ? "#1e1b4b"
            : isCourtroom
            ? "#1f0909"
            : "#0f172a",
      }}
    >
      <Audio src={staticFile("voiceover.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true }}
        camera={{ fov: 38, position: [8, 6, 12] }}
      >
        <CameraRig scene={scene} frame={frame} />

        <ambientLight
          intensity={isCourtroom ? 0.32 : location === "court" ? 0.72 : 0.6}
          color={isCourtroom ? "#fca5a5" : "#fffbeb"}
        />
        <directionalLight
          position={location === "court" ? [-12, 14, 10] : [8, 14, 10]}
          intensity={isCourtroom ? 1.15 : 1.45}
          color={
            isCourtroom
              ? "#ef4444"
              : isGeniusMode
              ? "#bae6fd"
              : "#fde68a"
          }
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-10, 8, -8]} intensity={0.45} color="#93c5fd" />

        {location === "court" ? (
          <group>
            <SchoolCourtEnv />

            {/* Vandi on Basketball Court */}
            <RobloxCharacter
              preset={CHARACTERS.vandi}
              position={[0, 0, 0]}
              rotationY={frame >= 490 ? 0.65 : 0.15}
              mood={vandiMood}
              isTalking={speaker === "vandi"}
              bounceY={dribbleBounce * 0.25}
              rightArmRotX={frame < 440 ? -0.75 + dribbleBounce : -0.2}
              rightProp="basketball"
            />
            <SparkleAura position={[0, 3.3, 0]} active={scene === "vandi_hero"} />

            {/* Bimo walking up & inviting */}
            <RobloxCharacter
              preset={CHARACTERS.bimo}
              position={[bimoWalkX, 0, 1.6]}
              rotationY={-1.1}
              mood={bimoMood}
              isTalking={speaker === "bimo"}
              isWalking={friendsWalking}
              rightArmRotX={speaker === "bimo" ? -1.4 : -0.15}
            />

            {/* Raka walking up */}
            <RobloxCharacter
              preset={CHARACTERS.raka}
              position={[rakaWalkX, 0, 2.2]}
              rotationY={-1.25}
              mood={rakaMood}
              isTalking={speaker === "raka"}
              isWalking={friendsWalking}
              rightArmRotX={speaker === "raka" ? -0.9 : -0.1}
            />
          </group>
        ) : (
          <group>
            <WarkopEnv
              tahuRemaining={tahuRemaining}
              isCourtroom={isCourtroom}
              openCashierDrawer={scene === "vandi_cashier" || scene === "vandi_skak_raka"}
            />

            {/* Bang Jali */}
            <RobloxCharacter
              preset={CHARACTERS.bang_jali}
              position={[bangJaliX, 0, bangJaliZ]}
              rotationY={0}
              mood="happy"
              isTalking={speaker === "bang_jali"}
              isWalking={bangJaliWalking}
              rightArmRotX={scene === "bill_drop" ? -1.25 : -0.45}
              rightProp="nota"
            />

            {/* Bimo (Left Seat) */}
            <RobloxCharacter
              preset={CHARACTERS.bimo}
              position={[-3.2, 0.32, 3.25]}
              rotationY={Math.PI}
              mood={bimoMood}
              isTalking={speaker === "bimo"}
              seated
              paleFreeze={isFrozen}
              headRotY={scene === "bimo_oscar" ? Math.sin(frame * 0.45) * 0.35 : 0}
              leftArmRotX={scene === "bimo_oscar" ? -0.7 - Math.sin(frame * 0.95) * 0.55 : -0.35}
              rightArmRotX={bimoEatArm}
              rightProp={scene === "vandi_skak_bimo" || isFrozen ? "phone_qris" : "none"}
            />

            {/* Vandi (Center Seat - Hero) */}
            <RobloxCharacter
              preset={CHARACTERS.vandi}
              position={[0, 0.32, 3.25]}
              rotationY={Math.PI}
              mood={vandiMood}
              isTalking={speaker === "vandi"}
              seated
              headRotY={
                scene === "vandi_skak_raka"
                  ? -0.45
                  : scene === "vandi_skak_bimo"
                  ? 0.45
                  : 0
              }
              rightArmRotX={isGeniusMode ? -1.25 : -0.35}
            />

            {/* Raka (Right Seat) */}
            <RobloxCharacter
              preset={CHARACTERS.raka}
              position={[3.2, 0.32, 3.25]}
              rotationY={Math.PI}
              mood={rakaMood}
              isTalking={speaker === "raka"}
              seated
              paleFreeze={isFrozen}
              rightArmRotX={scene === "raka_100k" ? -1.45 : -0.35}
              rightProp={scene === "raka_100k" || scene === "vandi_skak_raka" ? "money_100k" : "none"}
            />

            {/* 3D VFX in Warkop */}
            <GeniusMathOrbit position={[0, 3.9, 3.25]} active={isGeniusMode} />
            <SweatDrops
              position={[-3.2, 4.3, 3.25]}
              active={scene === "bimo_oscar" || scene === "vandi_skak_bimo"}
            />
            <ExclamationPop position={[-3.2, 5.0, 3.25]} active={scene === "courtroom" || scene === "bill_drop"} />
            <ExclamationPop position={[3.2, 5.0, 3.25]} active={scene === "courtroom" || scene === "bill_drop"} />
          </group>
        )}
      </ThreeCanvas>

      <ShortsOverlay
        segment={segment}
        isCourtroom={isCourtroom}
        isGeniusMode={isGeniusMode}
      />
    </AbsoluteFill>
  );
};
