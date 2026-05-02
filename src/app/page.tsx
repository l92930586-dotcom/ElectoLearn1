import Link from "next/link";
import { ArrowRight, Globe, CheckCircle2, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="max-w-3xl space-y-8">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Understand Elections <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            in Under 10 Minutes
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          ElectoLearn is your interactive tutor for understanding the complex machinery of democracy. Start your journey below.
        </p>

        <div className="grid md:grid-cols-3 gap-6 pt-8 max-w-4xl mx-auto text-left">
          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
            <Globe className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Interactive Guide</h3>
            <p className="text-slate-400 text-sm">Learn about the election system step-by-step.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
            <CheckCircle2 className="w-10 h-10 text-green-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Interactive Quizzes</h3>
            <p className="text-slate-400 text-sm">Test your knowledge after each stage with quick, engaging quizzes.</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
            <BookOpen className="w-10 h-10 text-purple-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Myths vs Facts</h3>
            <p className="text-slate-400 text-sm">Debunk common misconceptions with our interactive flip cards.</p>
          </div>
        </div>

        <div className="pt-10">
          <Link 
            href="/learn/india/registration"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25 ring-1 ring-blue-500/50"
          >
            Start Learning Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
