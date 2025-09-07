import { type PresetConfig } from "react-native-animated-glow";

export const listening: PresetConfig = {
  metadata: {
    name: "Listening",
    textColor: "#FFFFFF",
    category: "Simple",
    tags: ["listening", "pulse", "white", "inner"],
  },
  states: [
    {
      name: "default",
      preset: {
        cornerRadius: 50,
        backgroundColor: "transparent",
        animationSpeed: 1.5,
        glowLayers: [
          {
            glowPlacement: "inside",
            colors: ["#FFFFFF"],
            glowSize: 32,
            opacity: 0.3,
            speedMultiplier: 2.5,
          },
          {
            glowPlacement: "inside",
            colors: ["#FFFFFF"],
            glowSize: 20,
            opacity: 0.5,
            speedMultiplier: 2,
          },
          {
            glowPlacement: "inside",
            colors: ["#FFFFFF"],
            glowSize: 8,
            opacity: 0.7,
            speedMultiplier: 1.5,
          },
        ],
      },
    },
  ],
};
