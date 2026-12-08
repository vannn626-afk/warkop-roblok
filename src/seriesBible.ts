export type CharacterId = "vandi" | "bimo" | "raka" | "bang_jali";

export type HairStyle = "comma" | "spiky" | "undercut" | "short_neat";

export type CharacterPreset = {
  id: CharacterId;
  displayName: string;
  badgeColor: string;
  shirtColor: string;
  pantsColor: string;
  skinColor: string;
  hairColor: string;
  hairStyle: HairStyle;
  cardiganColor?: string;
  tieColor?: string;
  tieSkewed?: boolean;
  hasWatch?: boolean;
  hasBackpack?: boolean;
  hasPlaster?: boolean;
  hasNeckHeadphones?: boolean;
  hasApron?: boolean;
  hasMustache?: boolean;
};

export const CHARACTERS: Record<CharacterId, CharacterPreset> = {
  vandi: {
    id: "vandi",
    displayName: "Vandi",
    badgeColor: "#2563eb",
    shirtColor: "#f8fafc",
    pantsColor: "#1e293b",
    skinColor: "#f5cba7",
    hairColor: "#0f172a",
    hairStyle: "comma",
    cardiganColor: "#1e3a8a",
    tieColor: "#1d4ed8",
    hasWatch: true,
    hasBackpack: true,
  },
  bimo: {
    id: "bimo",
    displayName: "Bimo",
    badgeColor: "#ea580c",
    shirtColor: "#f8fafc",
    pantsColor: "#1d4ed8",
    skinColor: "#f0be8d",
    hairColor: "#451a03",
    hairStyle: "spiky",
    tieColor: "#dc2626",
    tieSkewed: true,
    hasPlaster: true,
  },
  raka: {
    id: "raka",
    displayName: "Raka",
    badgeColor: "#059669",
    shirtColor: "#f8fafc",
    pantsColor: "#1e40af",
    skinColor: "#ecc094",
    hairColor: "#1f2937",
    hairStyle: "undercut",
    tieColor: "#334155",
    hasNeckHeadphones: true,
  },
  bang_jali: {
    id: "bang_jali",
    displayName: "Bang Jali",
    badgeColor: "#d97706",
    shirtColor: "#15803d",
    pantsColor: "#374151",
    skinColor: "#dca574",
    hairColor: "#1f2937",
    hairStyle: "short_neat",
    hasApron: true,
    hasMustache: true,
  },
};
