# Where Are My Eyes? 👁️

A high-performance eye-tracking application built with Expo, React Native Vision Camera, and ML Kit.

## Features
- **Real-time Tracking:** Low-latency eye tracking using Vision Camera Frame Processors.
- **Visual Feedback:** Cyber-themed Skia overlay that follows your eye movements.
- **Blink Detection:** Responsive UI that reacts to eye openness probability.
- **Performance:** Powered by Reanimated and Worklets for 60FPS interaction.

## Prerequisites
- Node.js & npm/yarn
- Expo CLI
- iOS/Android Physical Device (Camera is required)

## Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dinkoooooooo/Where-are-my-eyes.git
   cd Where-are-my-eyes
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Native Modules:**
   ```bash
   npx expo install
   ```

## Running the App

Since this app uses native modules (`react-native-vision-camera`, `react-native-skia`), it **cannot be run in Expo Go**. You must create a development build.

### For iOS:
```bash
npx expo run:ios
```

### For Android:
```bash
npx expo run:android
```

## How it Works
- **Vision Camera:** Handles the raw camera stream.
- **Face Detector Plugin:** Processes frames in a background worklet to find facial landmarks.
- **Reanimated Shared Values:** Pipes coordinates from the background thread to the UI thread with zero bridge traffic.
- **Skia Canvas:** Renders high-performance vector graphics on top of the camera preview.

## License
MIT
