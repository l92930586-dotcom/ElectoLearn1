"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, HelpCircle, Info, PlayCircle } from "lucide-react";
import { countries } from "@/data/electionData";

export default function LearnStagePage() {
  const params = useParams();
  const router = useRouter();
  const countryId = params.country as string;
  const stageId = params.stage as string;

  const country = countries[countryId as keyof typeof countries];
  
  if (!country) return <div className="p-8 text-white">Country not found.</div>;

  const currentStageIndex = country.stages.findIndex(s => s.id === stageId);
  const currentStage = country.stages[currentStageIndex];

  if (!currentStage) return <div className="p-8 text-white">Stage not found.</div>;

  const nextStage = country.stages[currentStageIndex + 1];

  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleNext = () => {
    if (nextStage) {
      setShowQuiz(false);
      setSelectedAnswer(null);
      setShowExplanation(false);
      router.push(`/learn/${countryId}/${nextStage.id}`);
    } else {
      router.push("/simulator");
    }
  };

  return (
    <div className="flex w-full h-[calc(100vh-65px)]">
      {/* Sidebar Timeline */}
      <div className="w-80 bg-slate-900 border-r border-slate-800 p-6 overflow-y-auto hidden md:block">
        <h2 className="text-xl font-bold mb-6 text-white tracking-tight">Election Timeline</h2>
        <div className="relative border-l-2 border-slate-700 ml-3">
          {country.stages.map((stage, idx) => {
            const isCurrent = stage.id === stageId;
            const isPast = idx < currentStageIndex;
            return (
              <div key={stage.id} className="mb-8 ml-6 relative">
                <span className={`absolute -left-[35px] flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-slate-900 ${
                  isCurrent ? "bg-blue-500" : isPast ? "bg-green-500" : "bg-slate-700"
                }`}>
                  {isPast ? <CheckCircle2 className="w-4 h-4 text-white" /> : <div className="w-2 h-2 bg-white rounded-full" />}
                </span>
                <button 
                  onClick={() => router.push(`/learn/${countryId}/${stage.id}`)}
                  className={`text-left block w-full ${isCurrent ? "text-blue-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}
                >
                  {stage.title}
                </button>
                <p className="text-sm text-slate-500 mt-1">{stage.shortDescription}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 relative">
        <div className="max-w-3xl mx-auto">
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium mb-4 ring-1 ring-blue-500/30">
              Stage {currentStageIndex + 1} of {country.stages.length}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              {currentStage.title}
            </h1>

            <div className="prose prose-invert prose-lg max-w-none text-slate-300">
              <p className="lead text-xl text-slate-200">{currentStage.shortDescription}</p>
              
              <div className="bg-slate-800/50 rounded-2xl p-6 my-8 border border-slate-700">
                <h3 className="flex items-center text-xl font-bold text-white mb-4">
                  <Info className="w-5 h-5 mr-2 text-blue-400" />
                  How it works
                </h3>
                <p>{currentStage.fullExplanation}</p>
              </div>

              <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-2xl p-6 my-8 border border-purple-500/20">
                <h3 className="flex items-center text-xl font-bold text-white mb-4">
                  <PlayCircle className="w-5 h-5 mr-2 text-purple-400" />
                  Real-world Example
                </h3>
                <p className="italic text-slate-300">{currentStage.realWorldExample}</p>
              </div>
              
              <div className="bg-slate-800/30 rounded-2xl p-6 my-8 border border-slate-700 border-l-4 border-l-green-500">
                <h3 className="text-lg font-bold text-white mb-2">Go Deeper</h3>
                <p className="text-sm">{currentStage.goDeeper}</p>
              </div>
            </div>

            {!showQuiz ? (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setShowQuiz(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full inline-flex items-center transition-all shadow-lg shadow-blue-500/20 hover:scale-105"
                >
                  <HelpCircle className="w-5 h-5 mr-2" />
                  Take Quick Quiz
                </button>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-12 bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                <h3 className="text-2xl font-bold text-white mb-6">Knowledge Check</h3>
                <p className="text-lg text-slate-200 mb-6">{currentStage.quiz.question}</p>
                
                <div className="space-y-3">
                  {currentStage.quiz.options.map((option, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrect = idx === currentStage.quiz.correctAnswer;
                    const showCorrect = showExplanation && isCorrect;
                    const showIncorrect = showExplanation && isSelected && !isCorrect;
                    
                    return (
                      <button
                        key={idx}
                        disabled={showExplanation}
                        onClick={() => {
                          setSelectedAnswer(idx);
                          setShowExplanation(true);
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                          showCorrect ? "bg-green-500/20 border-green-500 text-green-300" :
                          showIncorrect ? "bg-red-500/20 border-red-500 text-red-300" :
                          isSelected ? "bg-blue-500/20 border-blue-500 text-blue-300" :
                          "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-6"
                    >
                      <div className={`p-4 rounded-xl ${selectedAnswer === currentStage.quiz.correctAnswer ? "bg-green-500/10 text-green-400" : "bg-orange-500/10 text-orange-400"}`}>
                        <p className="font-bold mb-1">{selectedAnswer === currentStage.quiz.correctAnswer ? "Correct!" : "Not quite."}</p>
                        <p className="text-sm">{currentStage.quiz.explanation}</p>
                      </div>
                      
                      <button
                        onClick={handleNext}
                        className="mt-6 w-full bg-white text-slate-900 hover:bg-slate-200 font-bold py-4 px-8 rounded-xl flex items-center justify-center transition-all"
                      >
                        {nextStage ? "Next Stage" : "Finish Learning"}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
