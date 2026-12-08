import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CHARACTERS } from "../seriesBible";
import { TimelineSegment } from "../timeline";

const renderHighlightedText = (text: string, highlight: string, accent: string) => {
  if (!highlight || !text.toLowerCase().includes(highlight.toLowerCase())) {
    return <span>{text}</span>;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);

  return (
    <>
      <span>{before}</span>
      <span style={{ color: accent }}>{match}</span>
      <span>{after}</span>
    </>
  );
};

export const ShortsOverlay: React.FC<{
  segment: TimelineSegment;
  isCourtroom: boolean;
  isGeniusMode: boolean;
}> = ({ segment, isCourtroom, isGeniusMode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - segment.start);
  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });
  const bubbleScale = spring({
    frame: localFrame - 2,
    fps,
    config: { damping: 12, stiffness: 185 },
  });

  const speakerPreset = segment.speaker ? CHARACTERS[segment.speaker] : null;
  const accentColor = isCourtroom ? "#f87171" : isGeniusMode ? "#38bdf8" : "#facc15";

  const isTransitionCard = segment.scene === "warkop_transition" && localFrame < 62;
  const transitionOpacity = isTransitionCard
    ? interpolate(localFrame, [0, 10, 48, 62], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Top Location / Mode Tag */}
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: isCourtroom
              ? "rgba(185, 28, 28, 0.92)"
              : isGeniusMode
              ? "rgba(3, 105, 161, 0.92)"
              : "rgba(15, 23, 42, 0.78)",
            border: `3px solid ${accentColor}`,
            color: "#ffffff",
            padding: "12px 30px",
            borderRadius: 14,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 1.2,
          }}
        >
          {isCourtroom
            ? "[SIDANG WARKOP] TOTAL NOTA: Rp 54.000"
            : isGeniusMode
            ? "[MODE RANKING 1] VANDI: 54.000 ÷ 3 = 18.000"
            : segment.location === "court"
            ? "LAPANGAN SEKOLAH • SORE"
            : "WARKOP BANG JALI • TONGKRONGAN"}
        </div>
      </div>

      {/* Transition Card */}
      {isTransitionCard && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(15, 23, 42, ${transitionOpacity * 0.92})`,
            justifyContent: "center",
            alignItems: "center",
            opacity: transitionOpacity,
          }}
        >
          <div
            style={{
              color: "#facc15",
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: 2,
              marginBottom: 14,
            }}
          >
            15 MENIT KEMUDIAN...
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 64,
              fontWeight: 900,
              backgroundColor: "#dc2626",
              padding: "16px 42px",
              borderRadius: 20,
              border: "4px solid #facc15",
            }}
          >
            WARKOP BANG JALI
          </div>
        </AbsoluteFill>
      )}

      {/* Roblox Color-Coded Chat Bubble */}
      {segment.bubble && speakerPreset && !isTransitionCard && (
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${Math.max(0.01, bubbleScale)})`,
          }}
        >
          <div
            style={{
              position: "relative",
              backgroundColor: "#ffffff",
              color: "#0f172a",
              padding: "20px 34px",
              borderRadius: 24,
              maxWidth: 820,
              boxShadow: "0 14px 36px rgba(0,0,0,0.38)",
              border: `5px solid ${speakerPreset.badgeColor}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: speakerPreset.badgeColor,
                color: "#ffffff",
                padding: "4px 16px",
                borderRadius: 999,
                fontSize: 22,
                fontWeight: 900,
                marginBottom: 10,
                textTransform: "uppercase",
              }}
            >
              {speakerPreset.displayName}
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.24 }}>
              {segment.bubble}
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -18,
                left: "50%",
                transform: "translateX(-50%) rotate(45deg)",
                width: 28,
                height: 28,
                backgroundColor: "#ffffff",
                borderRight: `5px solid ${speakerPreset.badgeColor}`,
                borderBottom: `5px solid ${speakerPreset.badgeColor}`,
              }}
            />
          </div>
        </div>
      )}

      {/* Kinetic Shorts Subtitles */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${0.88 + popScale * 0.12})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            color: "#ffffff",
            padding: "22px 34px",
            borderRadius: 24,
            fontSize: 45,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.28,
            textShadow: "0 4px 12px rgba(0,0,0,0.8)",
            border: `3px solid ${accentColor}`,
          }}
        >
          {renderHighlightedText(segment.text, segment.highlight, accentColor)}
        </div>

        {segment.scene === "cta" && (
          <div
            style={{
              marginTop: 24,
              backgroundColor: "#facc15",
              color: "#0f172a",
              padding: "14px 36px",
              borderRadius: 999,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: "0 8px 24px rgba(250, 204, 21, 0.55)",
            }}
          >
            Tag temen lo di kolom komentar!
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
