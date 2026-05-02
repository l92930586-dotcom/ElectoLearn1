"use client";

import { useState } from "react";
import { scenariosData } from "@/data/scenariosData";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function SimulatorPage() {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showOutcome, setShowOutcome] = useState(false);

  const scenario = scenariosData[currentScenarioIndex];

  const handleNext = () => {
    if (currentScenarioIndex < scenariosData.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1);
      setSelectedOption(null);
      setShowOutcome(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Election Simulator
        </h1>
        <p className="text-xl text-slate-400">
          Test your understanding of constitutional rules in tricky situations. What would happen if...?
        </p>
      </div>

      <motion.div 
        key={scenario.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl"
      >
        <div className="inline-block px-3 py-1 rounded-full bg-slate-700 text-slate-300 text-sm font-medium mb-6">
          Scenario {currentScenarioIndex + 1} of {scenariosData.length}
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-6">{scenario.title}</h2>
        <p className="text-lg text-slate-300 mb-8 leading-relaxed">
          {scenario.description}
        </p>

        <div className="space-y-4">
          {scenario.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = option.isCorrect;
            const showCorrect = showOutcome && isCorrect;
            const showIncorrect = showOutcome && isSelected && !isCorrect;

            return (
              <button
                key={idx}
                disabled={showOutcome}
                onClick={() => {
                  setSelectedOption(idx);
                  setShowOutcome(true);
                }}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${
                  showCorrect ? "bg-green-500/20 border-green-500 text-green-300" :
                  showIncorrect ? "bg-red-500/20 border-red-500 text-red-300" :
                  isSelected ? "bg-blue-500/20 border-blue-500 text-blue-300" :
                  "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option.text}</span>
                  {showCorrect && <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 ml-4" />}
                  {showIncorrect && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 ml-4" />}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {showOutcome && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-8 overflow-hidden"
            >
              <div className={`p-6 rounded-2xl border ${
                scenario.options[selectedOption!].isCorrect 
                  ? "bg-green-500/10 border-green-500/30 text-green-400" 
                  : "bg-orange-500/10 border-orange-500/30 text-orange-400"
              }`}>
                <h3 className="font-bold text-xl mb-2">
                  {scenario.options[selectedOption!].isCorrect ? "Spot On!" : "Not Quite."}
                </h3>
                <p className="text-lg">{scenario.options[selectedOption!].outcome}</p>
              </div>

              {currentScenarioIndex < scenariosData.length - 1 && (
                <button
                  onClick={handleNext}
                  className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all"
                >
                  Next Scenario
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
