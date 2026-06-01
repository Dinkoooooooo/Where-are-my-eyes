import { useSharedValue, withSpring } from 'react-native-reanimated';
import { useFaceDetector, FaceDetectionOptions } from 'react-native-vision-camera-face-detector';
import { useCallback, useMemo } from 'react';
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const useEyeTracking = () => {
  const leftEyeX = useSharedValue(0);
  const leftEyeY = useSharedValue(0);
  const rightEyeX = useSharedValue(0);
  const rightEyeY = useSharedValue(0);
  
  const leftEyeOpen = useSharedValue(1);
  const rightEyeOpen = useSharedValue(1);
  
  const isTracking = useSharedValue(false);

  const faceDetectionOptions = useMemo((): FaceDetectionOptions => ({
    performanceMode: 'fast',
    landmarkMode: 'all',
    classificationMode: 'all',
  }), []);

  const { detectFaces } = useFaceDetector(faceDetectionOptions);

  const processFaces = useCallback((faces: any[], frame: any) => {
    'worklet';
    if (faces.length > 0) {
      const face = faces[0];
      isTracking.value = true;

      // Landmark indices might vary by version, but usually 'leftEye' and 'rightEye' are keys
      // The plugin returns coordinates in frame space. We need to map them.
      if (face.landmarks) {
        const leftEye = face.landmarks.leftEye;
        const rightEye = face.landmarks.rightEye;

        if (leftEye) {
          leftEyeX.value = (leftEye.x / frame.width) * SCREEN_WIDTH;
          leftEyeY.value = (leftEye.y / frame.height) * SCREEN_HEIGHT;
        }

        if (rightEye) {
          rightEyeX.value = (rightEye.x / frame.width) * SCREEN_WIDTH;
          rightEyeY.value = (rightEye.y / frame.height) * SCREEN_HEIGHT;
        }
      }

      if (face.leftEyeOpenProbability !== undefined) {
        leftEyeOpen.value = withSpring(face.leftEyeOpenProbability);
      }
      if (face.rightEyeOpenProbability !== undefined) {
        rightEyeOpen.value = withSpring(face.rightEyeOpenProbability);
      }
    } else {
      isTracking.value = false;
    }
  }, []);

  return {
    detectFaces,
    processFaces,
    eyeData: {
      leftEyeX,
      leftEyeY,
      rightEyeX,
      rightEyeY,
      leftEyeOpen,
      rightEyeOpen,
      isTracking,
    },
  };
};
