import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, RefreshCw } from 'lucide-react';

const ResultCard = ({ result, onReset }) => {
    React.useEffect(() => {
        const saveResult = () => {
            const newGuess = {
                id: Date.now().toString(),
                text: result.text,
                timestamp: new Date().toISOString(),
                isLocal: true
            };

            const existing = JSON.parse(localStorage.getItem('businessIdeaGuesses') || '[]');
            const updated = [newGuess, ...existing].slice(0, 10); // Keep last 10
            localStorage.setItem('businessIdeaGuesses', JSON.stringify(updated));
        };

        saveResult();
    }, [result]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl max-w-md w-full border border-white/20 text-center"
        >
            <div className="mb-6 flex justify-center">
                <div className="p-4 bg-yellow-500/20 rounded-full text-yellow-300 border border-yellow-500/30">
                    <Lightbulb size={48} />
                </div>
            </div>

            <h2 className="text-xl text-gray-300 mb-2">Die Idee ist:</h2>
            <h1 className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {result.text}
            </h1>

            <button
                onClick={onReset}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all hover:scale-105 active:scale-95"
            >
                <RefreshCw size={20} />
                <span>Nochmal spielen</span>
            </button>
        </motion.div>
    );
};

export default ResultCard;
