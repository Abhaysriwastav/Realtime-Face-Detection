import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Camera, AlertCircle } from 'lucide-react';

const WebcamCapture = ({ onEmotionData }) => {
    const videoRef = useRef(null);
    const textRef = useRef(null); // To store ref to the socket if needed or just use state
    const socketRef = useRef(null);
    const [error, setError] = useState(null);
    const [isStreaming, setIsStreaming] = useState(false);

    // Capture frame function
    const captureFrame = useCallback(() => {
        if (videoRef.current && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(videoRef.current, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8); // 0.8 quality

            socketRef.current.send(JSON.stringify({ image: dataUrl }));
        }
    }, []);

    useEffect(() => {
        // 1. Setup Webcam
        const startWebcam = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setIsStreaming(true);
            } catch (err) {
                setError("Camera access denied or not available.");
                console.error(err);
            }
        };

        startWebcam();

        // 2. Setup WebSocket
        const connectWebSocket = () => {
            // Use local IP or localhost. If on same machine, localhost is fine.
            // Assuming backend is at localhost:8000
            const ws = new WebSocket('ws://localhost:8000/ws/detect/');
            socketRef.current = ws;

            ws.onopen = () => {
                console.log("Connected to Emotion Detector Service");
            };

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    if (data.success && data.faces) {
                        onEmotionData(data.faces);
                    }
                } catch (e) {
                    console.error("Error parsing WS message", e);
                }
            };

            ws.onError = (e) => {
                console.error("WebSocket error", e);
            };

            ws.onclose = () => {
                console.log("WebSocket disconnected. Retrying in 3s...");
                setTimeout(connectWebSocket, 3000);
            };
        };

        connectWebSocket();

        return () => {
            if (socketRef.current) socketRef.current.close();
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
        };
    }, [onEmotionData]);

    // Loop to capture frames
    useEffect(() => {
        let interval;
        if (isStreaming) {
            // Capture every 100ms (10 FPS)
            interval = setInterval(captureFrame, 100);
        }
        return () => clearInterval(interval);
    }, [isStreaming, captureFrame]);

    return (
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-800 bg-gray-900 aspect-video">
            {error ? (
                <div className="flex flex-col items-center justify-center h-full text-red-500">
                    <AlertCircle size={48} className="mb-2" />
                    <p>{error}</p>
                </div>
            ) : (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform scale-x-[-1]"
                />
            )}

            <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-full text-xs text-green-400 font-mono flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                width: {videoRef.current?.videoWidth || 0}px
            </div>
        </div>
    );
};

export default WebcamCapture;
