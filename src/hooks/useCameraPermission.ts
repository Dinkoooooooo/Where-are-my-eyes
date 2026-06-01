import React, { useCallback, useEffect, useState } from 'react';
import { Camera, CameraPermissionStatus } from 'react-native-vision-camera';
import { Linking } from 'react-native';

export const useCameraPermission = () => {
  const [status, setStatus] = useState<CameraPermissionStatus>('not-determined');

  const requestPermission = useCallback(async () => {
    const permission = await Camera.requestCameraPermission();
    setStatus(permission);

    if (permission === 'denied') {
      await Linking.openSettings();
    }
  }, []);

  useEffect(() => {
    Camera.getCameraPermissionStatus().then(setStatus);
  }, []);

  return {
    status,
    requestPermission,
    hasPermission: status === 'granted',
  };
};
