import React from "react";
import { Composition } from "remotion";
import { Ep2WarkopScene } from "./Ep2WarkopScene";
import { TOTAL_FRAMES, VIDEO_FPS } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Ep2WarkopRoblox"
      component={Ep2WarkopScene}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={1080}
      height={1920}
    />
  );
};
