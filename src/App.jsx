import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';
import RecentGuesses from './components/RecentGuesses';
import questionsData from './data/questions.json';
import { BrainCircuit } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, result
  const [currentQuestionId, setCurrentQuestionId] = useState('root');
  const [history, setHistory] = useState([]);

  const currentQuestion = questionsData.find(q => q.id === currentQuestionId);

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionId('root');
    setHistory([]);
  };

  const handleAnswer = (answer) => {
    const nextId = currentQuestion[answer];
    const nextNode = questionsData.find(q => q.id === nextId);

    if (nextNode) {
      if (nextNode.isResult) {
        setCurrentQuestionId(nextId);
        setGameState('result');
      } else {
        setHistory([...history, currentQuestionId]);
        setCurrentQuestionId(nextId);
      }
    } else {
      console.error('Next node not found:', nextId);
    }
  };

  const handleReset = () => {
    setGameState('start');
    setCurrentQuestionId('root');
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px]" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center z-10"
          >
            <div className="mb-8 flex justify-center">
              <div className="p-6 bg-indigo-500/20 rounded-2xl border border-indigo-500/30 text-indigo-300">
                <BrainCircuit size={64} />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Business Idea <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                Guesser
              </span>
            </h1>
            <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto">
              Beantworte ein paar einfache Fragen und ich errate die Business-Idee deines Bruders.
            </p>
            <button
              onClick={handleStart}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/25"
            >
              Los geht's
            </button>

            <RecentGuesses />
          </motion.div>
        )}

        {gameState === 'playing' && currentQuestion && (
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            onAnswer={handleAnswer}
          />
        )}

        {gameState === 'result' && currentQuestion && (
          <ResultCard
            key="result"
            result={currentQuestion}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
