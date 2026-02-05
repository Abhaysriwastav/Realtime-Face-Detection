import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EmotionChart = ({ data }) => {
    // Data format expected: [{ time: '10:00:01', happy: 0.8, sad: 0.1, ... }]

    return (
        <div className="w-full h-64 bg-gray-800/50 rounded-xl p-4 border border-gray-700 backdrop-blur-sm">
            <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase tracking-wider">Emotion Trends</h3>
            <div className="w-full h-full pb-6">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorHappy" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorAngry" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                        <XAxis dataKey="time" hide />
                        <YAxis hide domain={[0, 1]} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                        />
                        <Area type="monotone" dataKey="happy" stroke="#22c55e" fillOpacity={1} fill="url(#colorHappy)" strokeWidth={2} />
                        <Area type="monotone" dataKey="angry" stroke="#ef4444" fillOpacity={1} fill="url(#colorAngry)" strokeWidth={2} />
                        <Area type="monotone" dataKey="neutral" stroke="#94a3b8" fillOpacity={1} fill="url(#colorNeutral)" strokeWidth={2} />
                        {/* Add more areas for other emotions if needed, but keeping it clean for now */}
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default EmotionChart;
