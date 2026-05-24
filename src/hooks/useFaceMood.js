import { useState, useCallback, useRef } from 'react';
import * as faceapi from '@vladmandic/face-api';

export function useFaceMood() {
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [error, setError] = useState(null);
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [allExpressions, setAllExpressions] = useState(null);
  
  const streamRef = useRef(null);
  const detectionIntervalRef = useRef(null);

  // Load the face-api.js models from local public/models directory
  const loadModels = useCallback(async () => {
    if (modelsLoaded || loadingModels) return;

    setLoadingModels(true);
    setError(null);

    try {
      // We load: tinyFaceDetector (face detection), faceLandmark68Net (features alignment), and faceExpressionNet (expressions)
      await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
      await faceapi.nets.faceLandmark68Net.loadFromUri('/models');
      await faceapi.nets.faceExpressionNet.loadFromUri('/models');
      
      setModelsLoaded(true);
    } catch (err) {
      console.error("Failed to load face-api models:", err);
      setError("FAILED_TO_LOAD_MODELS");
    } finally {
      setLoadingModels(false);
    }
  }, [modelsLoaded, loadingModels]);

  // Request camera and start stream on a video element
  const startVideo = useCallback(async (videoElement) => {
    if (!videoElement) return;
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        },
        audio: false
      });

      videoElement.srcObject = stream;
      streamRef.current = stream;
      videoElement.play();
    } catch (err) {
      console.error("Error accessing webcam:", err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError("CAMERA_PERMISSION_DENIED");
      } else {
        setError("CAMERA_NOT_FOUND");
      }
      throw err;
    }
  }, []);

  // Stop video stream and clear detection loops
  const stopVideo = useCallback((videoElement) => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (videoElement) {
      videoElement.srcObject = null;
    }

    setDetectedEmotion(null);
    setConfidence(0);
    setAllExpressions(null);
  }, []);

  // Start real-time detection on the active video stream
  const startDetection = useCallback((videoElement) => {
    if (!videoElement || !modelsLoaded) return;

    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }

    const options = new faceapi.TinyFaceDetectorOptions({
      inputSize: 224,
      scoreThreshold: 0.5
    });

    detectionIntervalRef.current = setInterval(async () => {
      if (videoElement.paused || videoElement.ended) return;

      try {
        const result = await faceapi
          .detectSingleFace(videoElement, options)
          .withFaceLandmarks()
          .withFaceExpressions();

        if (result && result.expressions) {
          const expressionsObj = result.expressions;
          setAllExpressions(expressionsObj);

          // Find the emotion with the highest confidence score
          let dominantEmotion = "neutral";
          let maxVal = 0;

          Object.keys(expressionsObj).forEach((emotion) => {
            if (expressionsObj[emotion] > maxVal) {
              maxVal = expressionsObj[emotion];
              dominantEmotion = emotion;
            }
          });

          setDetectedEmotion(dominantEmotion);
          setConfidence(maxVal);
        } else {
          // No face detected in this frame
          setDetectedEmotion(null);
          setConfidence(0);
        }
      } catch (err) {
        console.error("Error during expression detection frame:", err);
      }
    }, 400); // scan every 400ms to conserve CPU and GPU power
  }, [modelsLoaded]);

  return {
    modelsLoaded,
    loadingModels,
    error,
    detectedEmotion,
    confidence,
    allExpressions,
    loadModels,
    startVideo,
    stopVideo,
    startDetection
  };
}
export default useFaceMood;
