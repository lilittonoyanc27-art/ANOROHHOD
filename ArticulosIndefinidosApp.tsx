import React, { useState } from 'react';
import { 
  Sparkles, 
  RefreshCcw, 
  ArrowRight,
  Compass,
  Info,
  Trophy,
  BookOpen,
  FlaskConical,
  User,
  MessageCircle,
  Wand2,
  Ghost,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

const CUSTOMERS = [
  { id: 1, sentence: "Tengo ___ perro.", article: "un", translation: "Ես մի շուն ունեմ:", item: "🐶" },
  { id: 2, sentence: "Busco ___ casa.", article: "una", translation: "Ես մի տուն եմ փնտրում:", item: "🏠" },
  { id: 3, sentence: "Compro ___ libros.", article: "unos", translation: "Ես մի քանի գրքեր եմ գնում:", item: "📚" },
  { id: 4, sentence: "Veo ___ flores.", article: "unas", translation: "Ես մի քանի ծաղիկներ եմ տեսնում:", item: "🌸" },
  { id: 5, sentence: "Hay ___ problema.", article: "un", translation: "Մի խնդիր կա: (բացառություն!)", item: "❓" },
  { id: 6, sentence: "Necesito ___ mapa.", article: "un", translation: "Ինձ մի քարտեզ է պետք: (բացառություն!)", item: "🗺️" },
  { id: 7, sentence: "Quiero ___ manzanas.", article: "unas", translation: "Ես մի քանի խնձոր եմ ուզում:", item: "🍎" },
  { id: 8, sentence: "Leo ___ revistas.", article: "unas", translation: "Ես մի քանի ամսագրեր եմ կարդում:", item: "📖" },
  { id: 9, sentence: "Tengo ___ gatos.", article: "unos", translation: "Ես մի քանի կատուներ ունեմ:", item: "🐱" },
  { id: 10, sentence: "Veo ___ estrella.", article: "una", translation: "Ես մի աստղ եմ տեսնում:", item: "⭐" },
  { id: 11, sentence: "Compro ___ coche.", article: "un", translation: "Ես մի մեքենա եմ գնում:", item: "🚗" },
  { id: 12, sentence: "Necesito ___ sillas.", article: "unas", translation: "Ինձ մի քանի աթոռներ են պետք:", item: "🪑" },
  { id: 13, sentence: "Hay ___ niños.", article: "unos", translation: "Մի քանի երեխաներ կան:", item: "👦" },
  { id: 14, sentence: "Veo ___ luna.", article: "una", translation: "Ես մի լուսին եմ տեսնում:", item: "🌙" },
  { id: 15, sentence: "Tengo ___ idea.", article: "una", translation: "Ես մի գաղափար ունեմ:", item: "💡" }
];

// --- Components ---

export default function ArticulosIndefinidosApp() {
  const [view, setView] = useState<'theory' | 'game' | 'result'>('theory');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showRunner, setShowRunner] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentCustomer = CUSTOMERS[currentIndex];

  const handleAnswer = (option: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSelectedOption(option);

    if (currentCustomer.article === option) {
      setFeedback('correct');
      setScore(prev => prev + 1);
      
      setTimeout(() => {
        advance();
      }, 1500);
    } else {
      setFeedback('wrong');
      setShowRunner(true);
      
      setTimeout(() => {
        setShowRunner(false);
        setFeedback(null);
        setSelectedOption(null);
        setIsAnimating(false);
      }, 2000);
    }
  };

  const advance = () => {
    if (currentIndex < CUSTOMERS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setFeedback(null);
      setSelectedOption(null);
      setIsAnimating(false);
    } else {
      setView('result');
    }
  };

  const reset = () => {
    setView('theory');
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setSelectedOption(null);
    setIsAnimating(false);
  };

  return (
    <div className="min-h-screen bg-indigo-50 text-slate-900 font-sans selection:bg-indigo-200 overflow-x-hidden">
      <div className="max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-[32px] shadow-xl border-4 border-indigo-200">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 rotate-3">
              <Wand2 className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic text-indigo-950">Հեքիաթային Խանութ</h1>
              <p className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-[0.2em]">Անորոշ Արտիկլներ</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-2 bg-yellow-100 rounded-full border-2 border-yellow-300 shadow-sm">
            <Sparkles className="w-4 h-4 text-yellow-600 fill-yellow-500" />
            <span className="text-sm font-black text-yellow-800">{score} միավոր</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border-b-8 border-indigo-200 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <FlaskConical className="w-64 h-64 rotate-12" />
                </div>
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="p-4 bg-indigo-100 rounded-2xl text-indigo-600 shadow-sm">
                    <Info className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-black tracking-tighter text-indigo-950 uppercase italic">Անորոշ Արտիկլներ</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 relative z-10">
                  <div className="bg-blue-50 p-8 rounded-[32px] border border-blue-100 space-y-4">
                    <h3 className="text-blue-700 font-black uppercase tracking-widest text-sm">Արական (Masculino)</h3>
                    <div className="space-y-2">
                      <p className="text-slate-700 font-medium">Եզակի: <b>UN</b> (un libro)</p>
                      <p className="text-slate-700 font-medium">Հոգնակի: <b>UNOS</b> (unos libros)</p>
                    </div>
                  </div>

                  <div className="bg-rose-50 p-8 rounded-[32px] border border-rose-100 space-y-4">
                    <h3 className="text-rose-700 font-black uppercase tracking-widest text-sm">Իգական (Femenino)</h3>
                    <div className="space-y-2">
                      <p className="text-slate-700 font-medium">Եզակի: <b>UNA</b> (una casa)</p>
                      <p className="text-slate-700 font-medium">Հոգնակի: <b>UNAS</b> (unas casas)</p>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 p-6 rounded-[24px] border border-indigo-200 text-indigo-800 text-sm font-bold italic">
                  ✨ Անորոշ արտիկլները օգտագործում ենք, երբ խոսում ենք մի բանի մասին առաջին անգամ կամ երբ այն կոնկրետ չէ:
                </div>
              </div>

              <button 
                onClick={() => setView('game')}
                className="w-full group relative bg-indigo-500 text-white p-8 rounded-[32px] font-black text-3xl shadow-2xl shadow-indigo-200 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-4 border-b-8 border-indigo-700"
              >
                ՄՏՆԵԼ ԽԱՆՈՒԹ
                <Wand2 className="group-hover:rotate-12 transition-transform w-8 h-8" />
              </button>
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col gap-8 relative"
            >
              {/* Running Character */}
              <AnimatePresence>
                {showRunner && (
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: '120vw', opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, ease: "linear" }}
                    className="fixed top-1/2 left-0 z-[100] pointer-events-none"
                  >
                    <div className="flex flex-col items-center">
                      <div className="text-8xl animate-bounce">🏃‍♂️</div>
                      <div className="bg-white px-6 py-3 rounded-full shadow-2xl border-4 border-indigo-500 font-black text-2xl text-indigo-600 whitespace-nowrap rotate-6">
                        ¡CORRE! ¡CORRE!
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Customer Request Area */}
              <div className="flex-1 bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border-b-8 border-indigo-200 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-4 left-4 text-xs font-black text-indigo-300 uppercase tracking-widest">
                  Հաճախորդ {currentIndex + 1} / {CUSTOMERS.length}
                </div>

                <div className="flex flex-col items-center gap-8 w-full">
                  <div className="relative">
                    <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center border-4 border-indigo-200 shadow-inner">
                      <User className="w-12 h-12 text-indigo-500" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-md border border-indigo-50">
                      <MessageCircle className="w-4 h-4 text-indigo-400" />
                    </div>
                  </div>

                  <div className="bg-indigo-50 p-8 rounded-[40px] border-4 border-dashed border-indigo-200 shadow-inner text-center space-y-4 w-full max-w-2xl relative">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-800 leading-relaxed">
                      {currentCustomer.sentence.split('___').map((part, i, arr) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className={`inline-block min-w-[120px] border-b-4 border-indigo-400 mx-2 italic px-2 transition-all ${feedback === 'correct' ? 'text-green-600' : 'text-indigo-600'}`}>
                              {selectedOption || "___"}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </h2>
                    <p className="text-xl font-bold text-slate-400 italic">({currentCustomer.translation})</p>

                    {/* Magical Item Appearance */}
                    <AnimatePresence>
                      {feedback === 'correct' && (
                        <motion.div
                          initial={{ scale: 0, rotate: -20 }}
                          animate={{ scale: 1, rotate: 0 }}
                          className="absolute -top-12 -right-12 text-7xl bg-white w-24 h-24 rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-300 z-20"
                        >
                          {currentCustomer.item}
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 text-yellow-400"
                          >
                            <Sparkles className="w-full h-full opacity-30" />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Potion Shelf */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["un", "una", "unos", "unas"].map((opt) => (
                  <motion.button
                    key={opt}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAnswer(opt)}
                    className={`relative p-6 rounded-[32px] font-black text-2xl transition-all border-b-8 shadow-xl flex flex-col items-center gap-3 ${
                      selectedOption === opt && feedback === 'wrong'
                        ? 'bg-red-500 border-red-700 text-white animate-shake'
                        : selectedOption === opt && feedback === 'correct'
                          ? 'bg-green-500 border-green-700 text-white'
                          : 'bg-white border-indigo-100 text-indigo-900 hover:border-indigo-400 hover:bg-indigo-50'
                    }`}
                  >
                    <FlaskConical className={`w-10 h-10 ${selectedOption === opt ? 'text-white' : 'text-indigo-400'}`} />
                    {opt.toUpperCase()}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-56 h-56 bg-indigo-500 rounded-[48px] flex items-center justify-center shadow-2xl rotate-6 relative z-10 border-8 border-indigo-400">
                  <Trophy className="w-28 h-28 text-white fill-white" />
                </div>
                <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-30 animate-pulse" />
              </div>

              <div className="space-y-6">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic text-indigo-950">ՀԵՔԻԱԹԸ ՀԱՋՈՂՎԵՑ!</h2>
                <div className="p-8 bg-white rounded-[32px] border border-indigo-100 shadow-xl">
                  <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Հեքիաթային միավորներ</p>
                  <p className="text-7xl font-black text-indigo-600">{score} / {CUSTOMERS.length}</p>
                  <p className="mt-4 text-xl font-bold text-slate-600">
                    Դու դարձար անորոշ արտիկլների իսկական վարպետ:
                  </p>
                </div>
              </div>

              <button 
                onClick={reset}
                className="bg-indigo-600 text-white px-16 py-6 rounded-full font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4 border-b-8 border-indigo-800"
              >
                <RefreshCcw />
                ՆՈՐ ՕՐ ԽԱՆՈՒԹՈՒՄ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-indigo-50">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              Spanish Learning • Magic Shop Edition
            </span>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}} />
    </div>
  );
}
