import React from 'react';
import { Smile, Frown, Meh, Angry, Zap } from 'lucide-react';

const StatsPanel = ({ currentEmotion }) => {
    const { dominant, emotions } = currentEmotion || {};

    const getIcon = (emotion) => {
        switch (emotion) {
            case 'happy': return <Smile className="w-12 h-12 text-green-400" />;
            case 'sad': return <Frown className="w-12 h-12 text-blue-400" />;
            case 'angry': return <Angry className="w-12 h-12 text-red-500" />;
            case 'neutral': return <Meh className="w-12 h-12 text-gray-400" />;
            case 'surprise': return <Zap className="w-12 h-12 text-yellow-400" />;
            default: return <Smile className="w-12 h-12 text-gray-500" />;
        }
    };

    const confidence = emotions && dominant ? Math.round(emotions[dominant] * 100) : 0;

    return (
        <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6 flex flex-col items-center justify-center space-y-4">
            <div className="p-4 bg-gray-900/50 rounded-full shadow-lg border border-gray-700">
                {getIcon(dominant)}
            </div>
            <div className="text-center">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 capitalize">
                    {dominant || "Waiting..."}
                </h2>
                <p className="text-gray-400 text-sm mt-1">Detected Emotion</p>
            </div>

            {dominant && (
                <div className="w-full mt-4">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Confidence</span>
                        <span>{confidence}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${confidence}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StatsPanel;
