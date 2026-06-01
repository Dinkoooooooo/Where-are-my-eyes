import React from 'react';
import { Canvas, Circle, Group, Mask, Rect, vec, RadialGradient } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';

interface EyeVisualizerProps {
  eyeData: {
    leftEyeX: { value: number };
    leftEyeY: { value: number };
    rightEyeX: { value: number };
    rightEyeY: { value: number };
    leftEyeOpen: { value: number };
    rightEyeOpen: { value: number };
    isTracking: { value: boolean };
  };
}

export const EyeVisualizer: React.FC<EyeVisualizerProps> = ({ eyeData }) => {
  const { leftEyeX, leftEyeY, rightEyeX, rightEyeY, leftEyeOpen, rightEyeOpen } = eyeData;

  const leftEyeOpacity = useDerivedValue(() => (eyeData.isTracking.value ? 1 : 0));

  return (
    <Canvas style={{ flex: 1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      {/* Left Eye */}
      <Group opacity={leftEyeOpacity}>
        <Circle cx={leftEyeX} cy={leftEyeY} r={30} color="#00E5FF33" />
        <Circle cx={leftEyeX} cy={leftEyeY} r={15} color="#00E5FF">
           <RadialGradient
            c={vec(0, 0)}
            r={15}
            colors={["#00E5FF", "#7000FF"]}
          />
        </Circle>
        {/* Pupil */}
        <Circle cx={leftEyeX} cy={leftEyeY} r={5} color="white" />
      </Group>

      {/* Right Eye */}
      <Group opacity={leftEyeOpacity}>
        <Circle cx={rightEyeX} cy={rightEyeY} r={30} color="#00E5FF33" />
        <Circle cx={rightEyeX} cy={rightEyeY} r={15} color="#00E5FF">
          <RadialGradient
            c={vec(0, 0)}
            r={15}
            colors={["#00E5FF", "#7000FF"]}
          />
        </Circle>
        {/* Pupil */}
        <Circle cx={rightEyeX} cy={rightEyeY} r={5} color="white" />
      </Group>
    </Canvas>
  );
};
