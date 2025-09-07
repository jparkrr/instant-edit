import { type PresetConfig } from "react-native-animated-glow";

export const intelligence: PresetConfig = {
  metadata: {
    name: "Apple Intelligence",
    textColor: "#FFFFFF",
    category: "Complex",
    tags: ["ai", "siri", "tech", "inset"],
  },
  states: [
    {
      name: "default",
      preset: {
        cornerRadius: 50,
        backgroundColor: "transparent",
        animationSpeed: 1,
        glowLayers: [
          {
            glowPlacement: "inside",
            colors: ["#0f00ff", "#ae1b6e", "#cf0000", "#ff9f10"],
            glowSize: 24,
            opacity: 0.3,
          },
          {
            glowPlacement: "inside",
            colors: ["#2f00ff", "#ae1b7c", "#cf0000", "#ffa435"],
            glowSize: 6,
            opacity: 0.5,
          },
          {
            glowPlacement: "inside",
            colors: ["#e9e3ff", "#ff54c5", "#ff2657", "#ffc388"],
            glowSize: 1,
            opacity: 1,
          },
          {
            glowPlacement: "inside",
            colors: ["#5b68ff", "#b2dfff"],
            glowSize: [0, 4, 4, 0],
            opacity: 0.2,
            speedMultiplier: 2,
            coverage: 0.4,
          },
          {
            glowPlacement: "inside",
            colors: ["#FFFFFF"],
            glowSize: [0, 2, 0],
            opacity: 0.2,
            speedMultiplier: 2,
            coverage: 0.4,
          },
        ],
      },
    },
  ],
};
