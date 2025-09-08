# InstantEdit ✨

An nano banana-powered photo editing app that transforms your images through natural voice commands. Simply take a photo, describe how you want it to look, and watch as AI instantly applies your creative vision.

## Features

### 📸 Smart Camera Interface

- Take photos with a clean, intuitive camera interface
- Front/back camera switching (mobile only)
- Example image gallery for quick testing

### 🎤 Voice-Powered Editing

- **Speech Recognition**: Describe your edits naturally using your voice
- **Contextual Understanding**: AI understands photo editing terms like "vintage", "black and white", "brighter", "artistic", etc.
- **Fallback Text Input**: Manual text input when voice isn't available
- **Real-time Processing**: Watch your edits happen with beautiful animated feedback

### 🎨 AI Image Processing

- **Style Transfer**: Apply artistic styles and filters
- **Color Adjustments**: Brightness, contrast, saturation modifications
- **Creative Effects**: Vintage, modern, sepia, blur, and more
- **Natural Language Processing**: Understands complex editing requests

### ✨ Beautiful Visual Effects

- **Animated Glows**: Custom Skia-powered glow effects during different states
- **Listening Mode**: Pulsing white glow while recording voice
- **Processing Mode**: Cupertino-inspired rainbow glow during AI processing
- **Interactive Buttons**: Rainbow-animated permission and action buttons

### 📱 Cross-Platform Sharing

- **Native Sharing**: Share edited images using platform-native share sheets
- **Web Share API**: Modern web sharing on supported browsers
- **File Management**: Automatic temporary file handling for sharing

## How It's Built

### Tech Stack

- **Framework**: Expo SDK 54 with React Native 0.81
- **Navigation**: Expo Router with file-based routing
- **Graphics**: React Native Skia for high-performance animations
- **Camera**: Expo Camera with base64 image capture
- **Speech**: Expo Speech Recognition with contextual vocabulary
- **Animations**: React Native Reanimated + custom glow effects
- **Image Processing**: Custom AI backend API integration

### Architecture

```
app/
├── _layout.tsx          # Root layout with providers
├── index.tsx            # Camera interface & example gallery
└── picture.tsx          # Image editing & sharing interface

contexts/
└── ImageContext.tsx     # Global image state management

effects/
├── intelligence.ts      # Cupertino-style glow
├── listening.ts         # Voice recording pulse effect
├── rainbow.ts           # Rainbow border animations
└── rainbowButton.ts     # Interactive button effects
```

### Key Technologies

- **React Native Skia**: Hardware-accelerated graphics and animations
- **Expo Speech Recognition**: Voice-to-text with custom vocabulary
- **React Native Animated Glow**: Custom glow effect library
- **Expo Image**: Optimized image rendering and manipulation
- **Context API**: Lightweight state management for image data

## Getting Started

1. **Install dependencies**

   ```bash
   bun install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.local.example .env.local
   # Add your API credentials
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on your preferred platform**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Press `w` for Web
   - Scan QR code with Development Client app

## Platform Support

- **iOS**: Full feature support with native camera and speech recognition
- **Android**: Full feature support with native permissions
- **Web**: Camera access + Web Speech API (browser dependent)

## Development Scripts

```bash
bun run start          # Start Expo development server
bun run ios           # Run on iOS simulator
bun run android       # Run on Android emulator
bun run web           # Run in web browser
bun run lint          # Run ESLint
```

## Deployment

```bash
bun run deploy:web     # Deploy web version
bun run deploy:native  # Deploy native updates via EAS
```
