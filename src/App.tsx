import React, { useState, useEffect, useMemo } from 'react';
import { 
  Brain, 
  Heart, 
  Calendar, 
  Users, 
  Zap, 
  AlertCircle, 
  ChevronLeft, 
  CheckCircle2, 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Search,
  ArrowRight,
  BookOpen,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, guides } from './data';
import { Category, Guide, Progress } from './types';

// --- Components ---

const ProgressBar = ({ progress, className = "" }: { progress: number, className?: string }) => (
  <div className={`h-2 w-full bg-brand-muted rounded-full overflow-hidden ${className}`}>
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      className="h-full bg-brand-gold"
    />
  </div>
);

const Timer = ({ onComplete }: { onComplete: () => void }) => {
  const [seconds, setSeconds] = useState(300); // 5 minutes
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      onComplete();
      // Play a simple beep sound if possible, or just alert
      try {
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        audio.play();
      } catch (e) {
        console.log('Audio play failed', e);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSeconds(300);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-brand-warm p-6 rounded-2xl flex flex-col items-center gap-4 border border-brand-muted">
      <div className="text-4xl font-display font-bold text-brand-gold">
        {formatTime(seconds)}
      </div>
      <div className="flex gap-3">
        <button 
          onClick={toggleTimer}
          className="p-3 rounded-full bg-brand-gold text-white hover:opacity-90 transition-all"
        >
          {isActive ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button 
          onClick={resetTimer}
          className="p-3 rounded-full bg-white text-brand-brown hover:bg-brand-muted transition-all border border-brand-muted"
        >
          <RotateCcw size={24} />
        </button>
      </div>
      <p className="text-xs text-brand-brown/60 font-medium">Timer de 5 minutos para o exercício</p>
    </div>
  );
};

// --- Main App ---

type Screen = 'HOME' | 'DASHBOARD' | 'CATEGORY_LIST' | 'GUIDE_DETAIL';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [progress, setProgress] = useState<Progress>({ completedGuides: [] });

  // Load progress
  useEffect(() => {
    const saved = localStorage.getItem('tdah_progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load progress', e);
      }
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('tdah_progress', JSON.stringify(progress));
  }, [progress]);

  const toggleGuideCompletion = (id: string) => {
    setProgress(prev => {
      const isCompleted = prev.completedGuides.includes(id);
      if (isCompleted) {
        return { completedGuides: prev.completedGuides.filter(gid => gid !== id) };
      } else {
        return { completedGuides: [...prev.completedGuides, id] };
      }
    });
  };

  const getCategoryProgress = (categoryId: string) => {
    const categoryGuides = guides.filter(g => g.categoryId === categoryId);
    const completedInCategory = categoryGuides.filter(g => progress.completedGuides.includes(g.id));
    return (completedInCategory.length / categoryGuides.length) * 100;
  };

  const totalProgress = (progress.completedGuides.length / guides.length) * 100;

  const filteredGuides = useMemo(() => {
    if (!searchQuery) return [];
    return guides.filter(g => 
      g.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const selectedCategory = categories.find(c => c.id === selectedCategoryId);
  const selectedGuide = guides.find(g => g.id === selectedGuideId);

  const getIcon = (iconName: string, size = 24, className = "") => {
    const icons: Record<string, any> = { Brain, Heart, Calendar, Users, Zap, AlertCircle };
    const IconComp = icons[iconName] || Brain;
    return <IconComp size={size} className={className} />;
  };

  // --- Screen Renderers ---

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto"
    >
      <div className="w-20 h-20 bg-brand-gold rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-brand-gold/20">
        <Brain size={40} className="text-white" />
      </div>
      <h1 className="text-5xl md:text-6xl font-display font-extrabold mb-4 text-brand-brown">
        Central <span className="text-brand-gold">TDAH</span>
      </h1>
      <p className="text-xl font-medium text-brand-gold mb-6">
        Aqui você aprende. No Planner você executa.
      </p>
      <p className="text-lg text-brand-brown/80 mb-10 leading-relaxed">
        20+ guias baseados em ciência para entender seu cérebro, controlar suas emoções e transformar sua rotina.
      </p>
      
      <button 
        onClick={() => setCurrentScreen('DASHBOARD')}
        className="btn-primary flex items-center gap-2 text-lg group"
      >
        Acessar meus guias
        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="grid grid-cols-3 gap-6 mt-16 opacity-40">
        {categories.map(cat => (
          <div key={cat.id} className="flex flex-col items-center gap-2">
            {getIcon(cat.icon, 24)}
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderDashboard = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto p-6 pb-24"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-display font-bold text-brand-brown">Central TDAH</h2>
          <p className="text-brand-brown/60">Bem-vindo à sua jornada de aprendizado.</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-brand-muted flex-1 md:max-w-xs">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-brand-brown flex items-center gap-1">
              <Trophy size={16} className="text-brand-gold" />
              Progresso Geral
            </span>
            <span className="text-sm font-bold text-brand-gold">
              {progress.completedGuides.length} de {guides.length} guias
            </span>
          </div>
          <ProgressBar progress={totalProgress} />
        </div>
      </header>

      <div className="relative mb-10">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-brown/40" size={20} />
        <input 
          type="text"
          placeholder="Buscar guia..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-brand-muted rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
        />
        {searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-brand-muted z-50 max-h-60 overflow-y-auto">
            {filteredGuides.length > 0 ? (
              filteredGuides.map(g => (
                <button 
                  key={g.id}
                  onClick={() => {
                    setSelectedGuideId(g.id);
                    setCurrentScreen('GUIDE_DETAIL');
                    setSearchQuery('');
                  }}
                  className="w-full text-left p-4 hover:bg-brand-warm flex items-center justify-between border-b border-brand-muted last:border-0"
                >
                  <span className="font-medium">{g.title}</span>
                  <ChevronRight size={16} className="text-brand-gold" />
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-brand-brown/60">Nenhum guia encontrado</div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => (
          <motion.button
            key={cat.id}
            whileHover={{ y: -5 }}
            onClick={() => {
              setSelectedCategoryId(cat.id);
              setCurrentScreen('CATEGORY_LIST');
            }}
            className="glass-card p-6 rounded-3xl text-left transition-all hover:shadow-lg group"
          >
            <div className="w-12 h-12 bg-brand-warm rounded-2xl flex items-center justify-center mb-4 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
              {getIcon(cat.icon)}
            </div>
            <h3 className="text-xl font-bold mb-1 text-brand-brown">{cat.name}</h3>
            <p className="text-sm text-brand-brown/60 mb-6">{cat.guidesCount} guias disponíveis</p>
            
            <div className="mt-auto">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Progresso</span>
                <span>{Math.round(getCategoryProgress(cat.id))}%</span>
              </div>
              <ProgressBar progress={getCategoryProgress(cat.id)} />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );

  const renderCategoryList = () => {
    if (!selectedCategory) return null;
    const categoryGuides = guides.filter(g => g.categoryId === selectedCategory.id);

    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="max-w-4xl mx-auto p-6 pb-24"
      >
        <button 
          onClick={() => setCurrentScreen('DASHBOARD')}
          className="flex items-center gap-2 text-brand-brown/60 font-bold mb-8 hover:text-brand-brown transition-colors"
        >
          <ChevronLeft size={20} />
          Voltar para categorias
        </button>

        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-brand-gold rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-gold/20">
            {getIcon(selectedCategory.icon, 28)}
          </div>
          <h2 className="text-4xl font-display font-bold text-brand-brown">{selectedCategory.name}</h2>
        </div>

        <div className="space-y-4">
          {categoryGuides.map(guide => {
            const isCompleted = progress.completedGuides.includes(guide.id);
            return (
              <button
                key={guide.id}
                onClick={() => {
                  setSelectedGuideId(guide.id);
                  setCurrentScreen('GUIDE_DETAIL');
                }}
                className="w-full glass-card p-5 rounded-2xl flex items-center justify-between group hover:border-brand-gold/40 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-brand-warm text-brand-brown/40'}`}>
                    {isCompleted ? <CheckCircle2 size={20} /> : <BookOpen size={20} />}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-brand-brown group-hover:text-brand-gold transition-colors">{guide.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-brand-brown/50">
                      <span className="flex items-center gap-1"><Clock size={14} /> {guide.timeToRead}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-brand-muted text-brand-brown/60'}`}>
                        {isCompleted ? 'Concluído' : 'Não iniciado'}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={20} className="text-brand-muted group-hover:text-brand-gold transition-colors" />
              </button>
            );
          })}
        </div>
      </motion.div>
    );
  };

  const renderGuideDetail = () => {
    if (!selectedGuide) return null;
    const isCompleted = progress.completedGuides.includes(selectedGuide.id);

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto p-6 pb-24"
      >
        <button 
          onClick={() => setCurrentScreen('CATEGORY_LIST')}
          className="flex items-center gap-2 text-brand-brown/60 font-bold mb-8 hover:text-brand-brown transition-colors"
        >
          <ChevronLeft size={20} />
          Voltar para a lista
        </button>

        <header className="mb-12">
          <div className="flex items-center gap-2 text-brand-gold font-bold text-sm uppercase tracking-widest mb-2">
            {selectedCategory?.name}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-brown mb-4 leading-tight">
            {selectedGuide.title}
          </h1>
          <div className="flex items-center gap-4 text-brand-brown/60">
            <span className="flex items-center gap-1 font-medium"><Clock size={18} /> {selectedGuide.timeToRead} de leitura</span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-green-600 font-bold">
                <CheckCircle2 size={18} /> Concluído
              </span>
            )}
          </div>
        </header>

        <div className="space-y-12">
          <section>
            <h3 className="text-2xl font-display font-bold text-brand-brown mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-brand-warm rounded-lg flex items-center justify-center text-brand-gold text-sm">01</span>
              O que é
            </h3>
            <div className="space-y-4 text-lg text-brand-brown/80 leading-relaxed">
              {selectedGuide.whatIs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          <section className="bg-brand-gold/5 p-8 rounded-3xl border border-brand-gold/10">
            <h3 className="text-2xl font-display font-bold text-brand-brown mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-brand-gold text-white rounded-lg flex items-center justify-center text-sm">02</span>
              Por que isso acontece com você
            </h3>
            <p className="text-lg text-brand-brown/80 leading-relaxed italic">
              "{selectedGuide.whyItHappens}"
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-display font-bold text-brand-brown mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-brand-warm rounded-lg flex items-center justify-center text-brand-gold text-sm">03</span>
              O que você pode fazer
            </h3>
            <div className="grid gap-4">
              {selectedGuide.whatToDo.map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white rounded-2xl border border-brand-muted shadow-sm">
                  <div className="text-brand-gold font-bold text-xl">{i + 1}</div>
                  <p className="text-brand-brown font-medium">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border-2 border-brand-gold/20 shadow-xl">
            <h3 className="text-2xl font-display font-bold text-brand-brown mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-brand-gold text-white rounded-lg flex items-center justify-center text-sm">04</span>
              Exercício de 5 minutos
            </h3>
            <p className="text-brand-brown/60 mb-8 font-medium">{selectedGuide.exercise.title}</p>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                {selectedGuide.exercise.steps.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-warm text-brand-gold text-xs flex items-center justify-center flex-shrink-0 font-bold">
                      {i + 1}
                    </div>
                    <p className="text-brand-brown/80 text-sm leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
              <Timer onComplete={() => console.log('Exercise finished!')} />
            </div>
          </section>

          <div className="pt-8 flex flex-col items-center gap-4">
            <button 
              onClick={() => toggleGuideCompletion(selectedGuide.id)}
              className={`w-full max-w-sm py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                isCompleted 
                ? 'bg-green-100 text-green-700 border-2 border-green-200' 
                : 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20 hover:scale-[1.02]'
              }`}
            >
              {isCompleted ? <><CheckCircle2 /> Concluído!</> : 'Marcar como concluído ✓'}
            </button>
            <button 
              onClick={() => setCurrentScreen('CATEGORY_LIST')}
              className="text-brand-brown/40 font-bold hover:text-brand-brown transition-colors"
            >
              Voltar para a lista
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen selection:bg-brand-gold/20">
      <AnimatePresence mode="wait">
        {currentScreen === 'HOME' && renderHome()}
        {currentScreen === 'DASHBOARD' && renderDashboard()}
        {currentScreen === 'CATEGORY_LIST' && renderCategoryList()}
        {currentScreen === 'GUIDE_DETAIL' && renderGuideDetail()}
      </AnimatePresence>

      {/* Navigation Bar (Mobile) */}
      {currentScreen !== 'HOME' && (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-2 flex items-center justify-around z-50">
          <button 
            onClick={() => setCurrentScreen('DASHBOARD')}
            className={`p-3 rounded-2xl transition-all ${currentScreen === 'DASHBOARD' ? 'bg-brand-gold text-white' : 'text-brand-brown/40 hover:bg-brand-warm'}`}
          >
            <Brain size={24} />
          </button>
          <button 
            onClick={() => {
              if (selectedCategoryId) setCurrentScreen('CATEGORY_LIST');
              else setCurrentScreen('DASHBOARD');
            }}
            className={`p-3 rounded-2xl transition-all ${currentScreen === 'CATEGORY_LIST' ? 'bg-brand-gold text-white' : 'text-brand-brown/40 hover:bg-brand-warm'}`}
          >
            <BookOpen size={24} />
          </button>
          <button 
            onClick={() => setCurrentScreen('HOME')}
            className="p-3 rounded-2xl text-brand-brown/40 hover:bg-brand-warm transition-all"
          >
            <RotateCcw size={24} />
          </button>
        </nav>
      )}
    </div>
  );
}

const ChevronRight = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);
