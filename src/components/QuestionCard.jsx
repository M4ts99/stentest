import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const QuestionCard = ({ question, onAnswer }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl max-w-md w-full border border-white/20"
    >
      <h2 className="text-2xl font-bold text-white mb-8 text-center leading-relaxed">
        {question.text}
      </h2>
      <div className="flex justify-center gap-6">
        <button
          onClick={() => onAnswer('no')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <X size={24} />
          <span>Nein</span>
        </button>
        <button
          onClick={() => onAnswer('yes')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <Check size={24} />
          <span>Ja</span>
        </button>
      </div>
    </motion.div>
  );
};

export default QuestionCard;
