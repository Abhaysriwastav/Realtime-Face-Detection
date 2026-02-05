import React, { useState, useCallback } from 'react';
import WebcamCapture from './components/WebcamCapture';
import EmotionChart from './components/EmotionChart';
import StatsPanel from './components/StatsPanel';
import { Activity } from 'lucide-react';

function App() {
  const [currentData, setCurrentData] = useState(null);
  const [history, setHistory] = useState([]);

  const handleEmotionData = useCallback((faces) => {
    if (faces && faces.length > 0) {
      const face = faces[0]; // Just handle first face for now
      setCurrentData(face);

      setHistory(prev => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();
        const newDataPoint = {
          time: timeStr,
          ...face.emotions
        };
        // Keep last 50 points
        const newHistory = [...prev, newDataPoint];
        if (newHistory.length > 50) newHistory.shift();
        return newHistory;
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-12 font-sans selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">EmoteAI</h1>
            <p className="text-gray-400 text-xs">Real-time Affective Computing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">System Online</span>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-160px)]">

        {/* Left Col: Webcam (2/3 width on large) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex-1 min-h-[400px]">
            <WebcamCapture onEmotionData={handleEmotionData} />
          </div>
          <div className="h-1/3">
            <EmotionChart data={history} />
          </div>
        </div>

        {/* Right Col: Stats */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="flex-1">
            <StatsPanel currentEmotion={currentData} />
          </div>

          {/* Additional Info / Debug raw data */}
          <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-4 overflow-hidden flex-1">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Raw Data Stream</h3>
            <div className="font-mono text-[10px] text-green-400/80 break-all">
              {currentData ? JSON.stringify(currentData.emotions, null, 2) : "Listening..."}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
