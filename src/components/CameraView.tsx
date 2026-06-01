import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
import { useEyeTracking } from '../hooks/useEyeTracking';
import { EyeVisualizer } from './EyeVisualizer';
import { runAtTargetFps } from 'react-native-worklets-core';

export const CameraView = () => {
  const device = useCameraDevice('front');
  const { detectFaces, processFaces, eyeData } = useEyeTracking();

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    const faces = detectFaces(frame);
    processFaces(faces, frame);
  }, [detectFaces, processFaces]);

  if (device == null) return (
    <View style={styles.container}>
      <Text style={styles.text}>No front camera found.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        frameProcessor={frameProcessor}
        pixelFormat="yuv"
      />
      <EyeVisualizer eyeData={eyeData} />
      <View style={styles.overlay}>
        <Text style={styles.title}>WHERE ARE MY EYES</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  text: {
    color: 'white',
    fontSize: 18,
  },
  overlay: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
  title: {
    color: '#00E5FF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 4,
    textShadowColor: '#00E5FF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
