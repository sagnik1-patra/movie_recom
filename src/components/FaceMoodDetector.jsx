import React, { useEffect, useRef, useState } from 'react';
import { Camera, ShieldAlert, Sparkles, RefreshCw, EyeOff, CheckCircle } from 'lucide-react';
import { moodMapping } from '../data/moodMapping';

export function FaceMoodDetector({ 
  useFaceMoodHook, 
  onMoodDetected, 
  onFallback 
}) {
  const {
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
  } = useFaceMoodHook;

  const videoRef = useRef(null);
  const [scanStatus, setScanStatus] = useState("idle"); // idle, loading, streaming, locking, locked
  const [lockedMood, setLockedMood] = useState(null);

  // 1. Load models on mount
  useEffect(() => {
    loadModels();
    return () => {
      stopVideo(videoRef.current);
    };
  }, [loadModels, stopVideo]);

  // 2. Start streaming video when models are loaded
  const handleStartScanner = async () => {
    setScanStatus("loading");
    try {
      await startVideo(videoRef.current);
      setScanStatus("streaming");
      startDetection(videoRef.current);
    } catch (err) {
      setScanStatus("error");
    }
  };

  // Auto-start scanner once models load
  useEffect(() => {
    if (modelsLoaded && scanStatus === "idle") {
      handleStartScanner();
    }
  }, [modelsLoaded, scanStatus]);

  // Handle locking in a detected emotion
  const handleLockMood = () => {
    if (!detectedEmotion) return;
    
    setScanStatus("locking");
    const emotionConfig = moodMapping.faceEmotionToMoodMap[detectedEmotion];
    const mappedMood = emotionConfig ? emotionConfig.mappedMood : "Nostalgic";
    
    setLockedMood(mappedMood);
    
    setTimeout(() => {
      setScanStatus("locked");
      // Stop video immediately
      stopVideo(videoRef.current);
      setTimeout(() => {
        onMoodDetected(mappedMood);
      }, 1000);
    }, 1200);
  };

  // Convert expressions object to sorted array for rendering bars
  const expressionList = allExpressions
    ? Object.keys(allExpressions).map((emotion) => ({
        name: emotion,
        value: allExpressions[emotion]
      })).sort((a, b) => b.value - a.value)
    : [];

  const activeEmotionInfo = detectedEmotion ? moodMapping.faceEmotionToMoodMap[detectedEmotion] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
      
      {/* Back link / header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
          AI Expression Scan
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base">
          Let our neural network classify your expression to match your current vibe
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Video Camera / Loading screen (Col span 7) */}
        <div className="md:col-span-7 flex flex-col justify-between p-6 rounded-2xl bg-neutral-900/40 border border-white/10 backdrop-blur-md relative overflow-hidden min-h-[350px]">
          
          {/* Laser Scanning Line Animation */}
          {scanStatus === "streaming" && detectedEmotion && (
            <div className="absolute left-0 right-0 h-[2px] bg-brand-teal/80 shadow-[0_0_10px_#14b8a6] z-20 animate-[bounce_3s_infinite]" />
          )}

          {/* Video Container */}
          <div className="relative aspect-video rounded-xl bg-black/60 overflow-hidden flex items-center justify-center border border-white/5 flex-grow mb-4">
            
            {/* Standard HTML Video */}
            <video
              ref={videoRef}
              className={`w-full h-full object-cover transform -scale-x-100 ${
                scanStatus === "streaming" ? "block" : "hidden"
              }`}
              muted
              playsInline
            />

            {/* Scanning Radar Graphic overlay */}
            {scanStatus === "streaming" && (
              <div className="absolute inset-0 border-[3px] border-brand-teal/30 rounded-xl pointer-events-none z-10">
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-brand-teal"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-brand-teal"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-brand-teal"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-brand-teal"></div>
              </div>
            )}

            {/* Model Weight Loader Loading screen */}
            {(!modelsLoaded || loadingModels) && (
              <div className="flex flex-col items-center justify-center text-center p-4">
                <div className="w-12 h-12 rounded-full border-4 border-brand-purple/20 border-t-brand-purple animate-spin mb-4" />
                <h4 className="text-white font-semibold mb-1">Loading AI mood detector...</h4>
                <p className="text-neutral-400 text-xs max-w-xs">Fetching model weights locally (neural expression classifier)</p>
              </div>
            )}

            {/* Camera Access Request */}
            {modelsLoaded && scanStatus === "loading" && (
              <div className="flex flex-col items-center justify-center text-center p-4 animate-pulse">
                <Camera className="w-12 h-12 text-brand-teal mb-4" />
                <h4 className="text-white font-semibold mb-1">Initializing Webcam</h4>
                <p className="text-neutral-400 text-xs">Please allow camera permissions when prompted...</p>
              </div>
            )}

            {/* Error Screens */}
            {(error || scanStatus === "error") && (
              <div className="flex flex-col items-center justify-center text-center p-6">
                <ShieldAlert className="w-12 h-12 text-brand-red mb-4 animate-bounce" />
                <h4 className="text-white font-semibold mb-2">Camera Access Restricted</h4>
                <p className="text-neutral-400 text-xs max-w-xs mb-4">
                  {error === "CAMERA_PERMISSION_DENIED" 
                    ? "Camera access was denied. Please adjust your browser privacy settings or choose manual selection." 
                    : "Could not establish stream with your camera. Verify connection."}
                </p>
                <div className="flex space-x-2">
                  <button 
                    onClick={handleStartScanner}
                    className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-2 rounded-lg transition"
                  >
                    <RefreshCw className="w-3. h-3" />
                    <span>Try Again</span>
                  </button>
                  <button 
                    onClick={onFallback}
                    className="bg-brand-red hover:bg-red-700 text-white text-xs px-3 py-2 rounded-lg transition"
                  >
                    Select Manually
                  </button>
                </div>
              </div>
            )}

            {/* Locked mood animation overlay */}
            {(scanStatus === "locking" || scanStatus === "locked") && (
              <div className="absolute inset-0 bg-neutral-950/90 z-30 flex flex-col items-center justify-center animate-[fadeIn_0.3s_ease-out]">
                <CheckCircle className="w-16 h-16 text-brand-teal mb-4 animate-bounce" />
                <h3 className="text-white text-2xl font-bold tracking-wide">
                  Mood Locked!
                </h3>
                <span className="text-neutral-400 text-sm mt-1">Analyzing selections...</span>
                <span className="mt-4 text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-purple">
                  {lockedMood}
                </span>
              </div>
            )}
          </div>

          {/* Privacy Disclaimer Banner */}
          <div className="flex items-center space-x-2.5 bg-brand-teal/5 border border-brand-teal/10 rounded-xl p-3 text-neutral-400 text-xs">
            <EyeOff className="w-4 h-4 text-brand-teal shrink-0" />
            <span>
              <strong>Your privacy is secure:</strong> Camera images are processed strictly locally in your browser memory. No data is stored, cached, or uploaded.
            </span>
          </div>
        </div>

        {/* Right Column: AI Analysis & Controls (Col span 5) */}
        <div className="md:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-neutral-900/40 border border-white/10 backdrop-blur-md relative overflow-hidden">
          
          <div className="flex-grow flex flex-col justify-center">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-1.5">
              <Sparkles className="w-5 h-5 text-brand-purple" />
              <span>Real-Time Expression Analyzer</span>
            </h3>

            {scanStatus === "streaming" ? (
              detectedEmotion ? (
                <div className="space-y-6">
                  
                  {/* Dominant emotion result */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <span className="text-neutral-400 text-xs block uppercase tracking-widest font-semibold mb-1">
                      Detected Emotion
                    </span>
                    <span className="text-4xl font-extrabold text-white">
                      {detectedEmotion.toUpperCase()}
                    </span>
                    <p className="text-brand-teal text-xs mt-2 font-medium">
                      Confidence Score: {Math.round(confidence * 100)}%
                    </p>
                  </div>

                  {/* Message mapping */}
                  {activeEmotionInfo && (
                    <div className="text-neutral-300 text-sm border-l-2 border-brand-purple pl-3 italic">
                      "{activeEmotionInfo.message}"
                    </div>
                  )}

                  {/* Confidence breakdown graph bars */}
                  <div className="space-y-2">
                    <span className="text-neutral-400 text-xs font-semibold block uppercase">
                      Neural Probability Matrix
                    </span>
                    {expressionList.slice(0, 4).map((expr) => (
                      <div key={expr.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-neutral-300">
                          <span className="capitalize">{expr.name}</span>
                          <span>{Math.round(expr.value * 100)}%</span>
                        </div>
                        <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-brand-purple to-brand-teal h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${Math.round(expr.value * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500">
                  <div className="animate-ping w-3 h-3 bg-brand-teal rounded-full mx-auto mb-4" />
                  <p className="text-sm">Align your face inside the frame to scan expressions...</p>
                </div>
              )
            ) : (
              <div className="text-center py-12 text-neutral-500">
                <p className="text-sm">Webcam feed inactive</p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="mt-8 space-y-3">
            <button
              onClick={handleLockMood}
              disabled={scanStatus !== "streaming" || !detectedEmotion}
              className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 text-sm ${
                scanStatus === "streaming" && detectedEmotion
                  ? 'bg-gradient-to-r from-brand-teal to-brand-purple text-white hover:opacity-90 shadow-brand-teal/20 active:scale-95'
                  : 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-white/5'
              }`}
            >
              <span>Lock Vibe & Recommend</span>
            </button>

            <button
              onClick={onFallback}
              className="w-full py-3 text-neutral-400 hover:text-white border border-white/10 bg-white/5 hover:bg-white/10 rounded-xl transition text-xs font-semibold"
            >
              Choose Mood Manually
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
export default FaceMoodDetector;
