import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, Globe } from 'lucide-react';
import questionsData from '../data/questions.json';

const RecentGuesses = () => {
    const [guesses, setGuesses] = useState([]);

    // Filter only result nodes for random generation
    const resultNodes = questionsData.filter(q => q.isResult);

    useEffect(() => {
        // 1. Load real local history
        const localHistory = JSON.parse(localStorage.getItem('businessIdeaGuesses') || '[]');

        // 2. Generate some initial fake "community" guesses
        const generateFakeGuess = () => {
            const randomResult = resultNodes[Math.floor(Math.random() * resultNodes.length)];
            return {
                id: Math.random().toString(36).substr(2, 9),
                text: randomResult.text,
                timestamp: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60)).toISOString(), // Random time in last hour
                isLocal: false,
                user: 'Anonymous User'
            };
        };

        const initialFakes = Array.from({ length: 4 }, generateFakeGuess);

        // Combine and sort by date (newest first)
        const combined = [...localHistory, ...initialFakes].sort((a, b) =>
            new Date(b.timestamp) - new Date(a.timestamp)
        ).slice(0, 6);

        setGuesses(combined);

        // 3. Simulate live updates (new guess every 5-15 seconds)
        const interval = setInterval(() => {
            const newGuess = { ...generateFakeGuess(), timestamp: new Date().toISOString() };
            setGuesses(prev => [newGuess, ...prev].slice(0, 6));
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-md mt-12">
            <div className="flex items-center gap-2 mb-4 text-slate-400 text-sm uppercase tracking-wider font-semibold">
                <Clock size={16} />
                <span>Kürzlich entdeckt</span>
            </div>

            <div className="space-y-3">
                <AnimatePresence initial={false}>
                    {guesses.map((guess) => (
                        <motion.div
                            key={guess.id}
                            initial={{ opacity: 0, height: 0, y: -20 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, scale: 0.9 }}
                            transition={{ duration: 0.4 }}
                            className={`
                flex items-center justify-between p-4 rounded-xl border backdrop-blur-sm
                ${guess.isLocal
                                    ? 'bg-indigo-500/10 border-indigo-500/30'
                                    : 'bg-white/5 border-white/10'}
              `}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`
                  p-2 rounded-full 
                  ${guess.isLocal ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-700/50 text-slate-400'}
                `}>
                                    {guess.isLocal ? <User size={16} /> : <Globe size={16} />}
                                </div>
                                <div>
                                    <div className="font-medium text-slate-200 text-sm">
                                        {guess.text}
                                    </div>
                                    <div className="text-xs text-slate-500">
                                        {guess.isLocal ? 'Du' : 'Jemand aus dem Internet'}
                                    </div>
                                </div>
                            </div>
                            <div className="text-xs text-slate-600 font-mono">
                                {new Date(guess.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default RecentGuesses;
