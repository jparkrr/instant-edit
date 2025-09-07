import { PresetConfig } from "react-native-animated-glow";

export const rainbowButton: PresetConfig = {
  states: [
    {
      name: "default",
      preset: {
        cornerRadius: 30,
        outlineWidth: 2,
        borderColor: [
          "rgba(238, 255, 0, 0.6)",
          "rgba(79, 255, 0, 0.6)",
          "rgba(46, 90, 255, 0.6)",
          "rgba(254, 0, 255, 0.6)",
          "rgba(231, 23, 23, 0.6)",
        ],
        backgroundColor: "rgba(10, 10, 10, 1)",
        animationSpeed: 0.5,
        borderSpeedMultiplier: 0.8,
        glowLayers: [
          {
            glowPlacement: "behind",
            colors: [
              "rgba(205, 201, 35, 0.4)",
              "rgba(0, 255, 79, 0.4)",
              "rgba(0, 119, 255, 0.4)",
              "rgba(239, 0, 255, 0.4)",
              "rgba(222, 28, 28, 0.4)",
            ],
            glowSize: 20,
            opacity: 0.1,
            speedMultiplier: 0.6,
            coverage: 1,
            relativeOffset: 0,
          },
          {
            glowPlacement: "behind",
            colors: [
              "rgba(185, 182, 32, 0.3)",
              "rgba(0, 255, 79, 0.3)",
              "rgba(0, 119, 255, 0.3)",
              "rgba(239, 0, 255, 0.3)",
              "rgba(222, 28, 28, 0.3)",
            ],
            glowSize: 6,
            opacity: 0.2,
            speedMultiplier: 0.6,
            coverage: 1,
            relativeOffset: 0,
          },
          {
            glowPlacement: "behind",
            colors: ["rgba(255, 255, 255, 0.3)"],
            glowSize: [2, 8, 8, 2],
            opacity: 0.1,
            speedMultiplier: 1,
            coverage: 0.3,
            relativeOffset: 0,
          },
        ],
      },
    },
    {
      name: "hover",
      transition: 400,
      preset: {
        animationSpeed: 0.7,
        glowLayers: [
          {
            glowSize: 25,
            opacity: 0.15,
          },
          {
            glowSize: 8,
            opacity: 0.25,
          },
          {
            glowSize: [2, 10, 10, 2],
            opacity: 0.15,
          },
        ],
      },
    },
    {
      name: "press",
      transition: 150,
      preset: {
        animationSpeed: 0.9,
        glowLayers: [
          {
            glowSize: 30,
            opacity: 0.2,
          },
          {
            glowSize: 10,
            opacity: 0.3,
          },
          {
            glowSize: [3, 12, 12, 3],
            opacity: 0.2,
          },
        ],
      },
    },
  ],
};
