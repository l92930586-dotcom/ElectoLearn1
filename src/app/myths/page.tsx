"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { mythsData } from "@/data/mythsData";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MythsPage() {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
          Myths vs Facts
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Elections are surrounded by rumors. Click on the cards below to reveal the truth behind common misconceptions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {mythsData.map((item) => (
          <div 
            key={item.id}
            className="perspective-1000 h-[300px] cursor-pointer"
            onClick={() => toggleFlip(item.id)}
          >
            <motion.div
              className="w-full h-full relative preserve-3d"
              animate={{ rotateY: flippedCards[item.id] ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
              {/* Front side (Myth) */}
              <div className="absolute w-full h-full backface-hidden rounded-3xl bg-slate-800 border border-slate-700 p-8 flex flex-col items-center justify-center text-center shadow-xl">
                <span className="text-red-400 font-bold tracking-widest uppercase text-sm mb-4">The Myth</span>
                <p className="text-2xl font-bold text-slate-200">"{item.myth}"</p>
                <div className="absolute bottom-6 text-slate-500 text-sm">Click to flip</div>
              </div>

              {/* Back side (Fact) */}
              <div 
                className="absolute w-full h-full backface-hidden rounded-3xl bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 p-8 flex flex-col items-center justify-center text-center shadow-xl"
                style={{ transform: "rotateY(180deg)" }}
              >
                <span className="text-green-400 font-bold tracking-widest uppercase text-sm mb-4">The Fact</span>
                <p className="text-xl font-bold text-white mb-4">{item.fact}</p>
                <p className="text-sm text-green-100/70">{item.explanation}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
