import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plane,
  Hotel,
  Utensils,
  Coffee,
  ShoppingBag,
  Bus,
  Navigation,
  MessageSquare,
  MapPin,
  Ticket,
  HelpCircle,
  Trophy,
  Sparkles,
  Heart,
  DollarSign,
  Award,
  ChevronRight,
  Play,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Volume2,
  ArrowLeft,
  Check,
  X,
  BookOpen,
  UserCheck,
  Zap,
  Star,
  Compass,
  Home
} from 'lucide-react';
import { sections, Section, questSteps, QuestStep } from './data';

function getIcon(name: string, className = "w-6 h-6") {
  switch (name) {
    case 'Plane': return <Plane className={className} />;
    case 'Hotel': return <Hotel className={className} />;
    case 'Utensils': return <Utensils className={className} />;
    case 'Coffee': return <Coffee className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Bus': return <Bus className={className} />;
    case 'Navigation': return <Navigation className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'MapPin': return <MapPin className={className} />;
    case 'Ticket': return <Ticket className={className} />;
    case 'HelpCircle': return <HelpCircle className={className} />;
    default: return <Sparkles className={className} />;
  }
}

export default function App() {
  // --- Core Game State with LocalStorage Persistence ---
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('hola_esp_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [medals, setMedals] = useState<string[]>(() => {
    const saved = localStorage.getItem('hola_esp_medals');
    return saved ? JSON.parse(saved) : [];
  });

  const [completedModules, setCompletedModules] = useState<number[]>(() => {
    const saved = localStorage.getItem('hola_esp_completed');
    return saved ? JSON.parse(saved) : [];
  });

  const [muteAudio, setMuteAudio] = useState<boolean>(false);
  const [speakingIndex, setSpeakingIndex] = useState<string | null>(null);

  // Persistence side-effects
  useEffect(() => {
    localStorage.setItem('hola_esp_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('hola_esp_medals', JSON.stringify(medals));
  }, [medals]);

  useEffect(() => {
    localStorage.setItem('hola_esp_completed', JSON.stringify(completedModules));
  }, [completedModules]);

  // View tabs: 'modules' | 'quest' | 'profile'
  const [activeTab, setActiveTab] = useState<'modules' | 'quest' | 'profile'>('modules');

  // Module Learning States
  const [selectedModule, setSelectedModule] = useState<Section | null>(null);
  const [moduleStep, setModuleStep] = useState<'phrases' | 'dialogue' | 'quiz' | 'scramble' | 'error' | 'roleplay' | 'complete'>('phrases');

  // Phrases step tracking
  const [activePhraseId, setActivePhraseId] = useState<string | null>(null);

  // Quiz step:
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [quizIsCorrect, setQuizIsCorrect] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // Word Scramble step:
  const [scrambleIndex, setScrambleIndex] = useState<number>(0);
  const [scrambleAnswer, setScrambleAnswer] = useState<string[]>([]);
  const [scrambleOptions, setScrambleOptions] = useState<string[]>([]);
  const [scrambleChecked, setScrambleChecked] = useState<boolean>(false);
  const [scrambleCorrect, setScrambleCorrect] = useState<boolean>(false);

  // Error Fix step:
  const [errorIndex, setErrorIndex] = useState<number>(0);
  const [errorInput, setErrorInput] = useState<string>('');
  const [errorShowCorrection, setErrorShowCorrection] = useState<boolean>(false);
  const [errorChecked, setErrorChecked] = useState<boolean>(false);
  const [errorIsNear, setErrorIsNear] = useState<boolean>(false);

  // Roleplay step:
  const [rpNodeId, setRpNodeId] = useState<string>('start');
  const [rpHistory, setRpHistory] = useState<{ speaker: 'spaniard' | 'tourist', text: string, translation: string, feedback?: string }[]>([]);
  const [rpPoints, setRpPoints] = useState<number>(0);
  const [rpIsEnded, setRpIsEnded] = useState<boolean>(false);

  // Quest states
  const [questIndex, setQuestIndex] = useState<number>(0);
  const [questEnergy, setQuestEnergy] = useState<number>(100);
  const [questBudget, setQuestBudget] = useState<number>(100);
  const [questXP, setQuestXP] = useState<number>(0);
  const [questState, setQuestState] = useState<'intro' | 'playing' | 'failed' | 'victory'>('intro');
  const [selectedQuestOptionIndex, setSelectedQuestOptionIndex] = useState<number | null>(null);
  const [questFeedback, setQuestFeedback] = useState<string | null>(null);

  // Translation reveal states
  const [revealedPhrases, setRevealedPhrases] = useState<Record<string, boolean>>({});
  const [revealedOptionIds, setRevealedOptionIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRevealedPhrases({});
  }, [selectedModule?.id, moduleStep]);

  useEffect(() => {
    setRevealedOptionIds({});
  }, [questIndex, rpNodeId]);

  // --- Voice Engine API Handler (Text to Speech) ---
  const speakSpanish = (text: string, phraseId: string | null = null) => {
    if (muteAudio) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.85;

      if (phraseId) {
        setSpeakingIndex(phraseId);
        utterance.onend = () => setSpeakingIndex(null);
        utterance.onerror = () => setSpeakingIndex(null);
      }

      window.speechSynthesis.speak(utterance);
    } else {
      // Flash temporary visual cue if not supported
      setSpeakingIndex(phraseId);
      setTimeout(() => setSpeakingIndex(null), 1500);
    }
  };

  // Helper to add XP and check medal achievements
  const awardXP = (amount: number) => {
    setXp((prev) => {
      const newXp = prev + amount;
      // Auto-unlock achievements based on milestone XP thresholds
      checkMedalMilestones(newXp);
      return newXp;
    });
  };

  const addMedal = (medalName: string) => {
    setMedals((prev) => {
      if (prev.includes(medalName)) return prev;
      return [...prev, medalName];
    });
  };

  const checkMedalMilestones = (currentXp: number) => {
    if (currentXp >= 100) addMedal("Առաջին քայլեր (100+ XP)");
    if (currentXp >= 300) addMedal("Օրինակելի աշակերտ (300+ XP)");
    if (currentXp >= 600) addMedal("Լեզվական պոլիգլոտ (600+ XP)");
  };

  // Calculate Level name based on XP
  const getLevelName = (score: number) => {
    if (score < 100) return "Սկսնակ (Principiante)";
    if (score < 300) return "Ճանապարհորդ (Viajero)";
    if (score < 600) return "Գիտակ (Conocedor)";
    return "Իսպանախոս Վարպետ (Maestro)";
  };

  // --- Scramble Word Actions ---
  const handleSelectScrambleWord = (word: string, index: number) => {
    if (scrambleChecked) return;
    setScrambleAnswer((prev) => [...prev, word]);
    setScrambleOptions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveScrambleWord = (word: string, index: number) => {
    if (scrambleChecked) return;
    setScrambleAnswer((prev) => prev.filter((_, i) => i !== index));
    setScrambleOptions((prev) => [...prev, word]);
  };

  const checkScrambleResult = (correctSentence: string) => {
    const userCombined = scrambleAnswer.join(' ').trim().toLowerCase().replace(/[¿?.,!]/g, '');
    const correctCombined = correctSentence.toLowerCase().replace(/[¿?.,!]/g, '').trim();

    const isCorrect = userCombined === correctCombined;
    setScrambleCorrect(isCorrect);
    setScrambleChecked(true);

    if (isCorrect) {
      awardXP(20);
    }
  };

  // --- Error Fix Actions ---
  const handleCheckErrorFix = (correctSentence: string) => {
    const userClean = errorInput.toLowerCase().trim().replace(/[¿?.,!]/g, '');
    const correctClean = correctSentence.toLowerCase().trim().replace(/[¿?.,!]/g, '');

    const isCorrect = userClean === correctClean;
    const isNearby = !isCorrect && (correctClean.includes(userClean) || userClean.length > correctClean.length * 0.7);

    setErrorIsNear(isNearby);
    setErrorChecked(true);
    setErrorShowCorrection(true);

    if (isCorrect) {
      awardXP(25);
    } else if (isNearby) {
      awardXP(10);
    }
  };

  // --- Roleplay Engine ---
  const startRoleplay = (module: Section) => {
    const startNode = module.roleplay.nodes[module.roleplay.startNodeId];
    setRpNodeId(module.roleplay.startNodeId);
    setRpHistory([
      {
        speaker: 'spaniard',
        text: startNode.spaniardResponse,
        translation: startNode.spaniardRepArm
      }
    ]);
    speakSpanish(startNode.spaniardResponse, 'rp-start');
    setRpPoints(0);
    setRpIsEnded(false);
  };

  const chooseRoleplayOption = (option: any, module: Section) => {
    // Save tourist action
    const currentHist = [...rpHistory];
    currentHist.push({
      speaker: 'tourist',
      text: option.textSpanish,
      translation: option.textArm,
      feedback: option.feedbackArm
    });

    setRpPoints((p) => p + option.scoreGained);

    if (option.isEnd) {
      setRpHistory(currentHist);
      setRpIsEnded(true);
      awardXP(option.scoreGained + 15);
      return;
    }

    // Node exists, transition
    const nextNode = module.roleplay.nodes[option.nextNodeId];
    if (nextNode) {
      currentHist.push({
        speaker: 'spaniard',
        text: nextNode.spaniardResponse,
        translation: nextNode.spaniardRepArm
      });
      setRpNodeId(option.nextNodeId);
      setRpHistory(currentHist);
      setTimeout(() => {
        speakSpanish(nextNode.spaniardResponse, `rp-${option.nextNodeId}`);
      }, 500);
    } else {
      // Fallback fallback end
      setRpIsEnded(true);
      awardXP(10);
    }
  };

  // --- Quest Actions ---
  const startQuest = () => {
    setQuestIndex(0);
    setQuestEnergy(100);
    setQuestBudget(100);
    setQuestXP(0);
    setQuestState('playing');
    setSelectedQuestOptionIndex(null);
    setQuestFeedback(null);
  };

  const chooseQuestOption = (step: QuestStep, optionIndex: number) => {
    const option = step.options[optionIndex];
    setSelectedQuestOptionIndex(optionIndex);
    setQuestFeedback(option.explanationArm);

    // Apply outcomes
    setQuestEnergy((e) => Math.max(0, Math.min(100, e + option.energyImpact)));
    setQuestBudget((b) => Math.max(0, b + option.budgetImpact));
    setQuestXP((xpVal) => xpVal + option.xpReward);
  };

  const advanceQuest = () => {
    // Check energy constraint
    const currentStep = questSteps[questIndex];
    const selectedOption = currentStep.options[selectedQuestOptionIndex || 0];

    setSelectedQuestOptionIndex(null);
    setQuestFeedback(null);

    const nextIndex = questIndex + 1;

    if (questEnergy <= 0) {
      setQuestState('failed');
      return;
    }

    if (nextIndex >= questSteps.length) {
      // Victory! Unlocking unique medal
      setQuestState('victory');
      awardXP(questXP);
      addMedal("Իսպանիայի Փորձագետ (Քվեստի հաղթող)");
    } else {
      setQuestIndex(nextIndex);
    }
  };

  const resetAllAppProgress = () => {
    if (window.confirm("Վստա՞հ եք, որ ուզում եք զրոյացնել Ձեր ամբողջ առաջընթացը, միավորներն ու մեդալները:")) {
      localStorage.clear();
      setXp(0);
      setMedals([]);
      setCompletedModules([]);
      setSelectedModule(null);
      setActiveTab('modules');
    }
  };

  return (
    <div className="min-h-screen bg-brand-offwhite text-slate-800 font-sans flex flex-col lg:flex-row h-screen overflow-hidden selection:bg-brand-red selection:text-white">
      {/* --- Desktop Left Sidebar Navigation (Sleek Interface Theme) --- */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col shadow-sm h-full shrink-0">
        <div className="p-6 border-b border-indigo-150 bg-brand-red text-white">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setSelectedModule(null); setActiveTab('modules'); }}>
            <span className="text-3xl">🇪🇸</span>
            <div>
              <h1 className="text-lg font-bold tracking-tight uppercase">¡Hola España!</h1>
              <p className="text-indigo-100 text-[10px] mt-0.5">Իսպաներեն զբոսաշրջիկների համար</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          <div className="px-4 py-2 text-[10px] font-bold text-slate-400 b-2 uppercase tracking-widest">Կատեգորիաներ</div>
          
          <button
            onClick={() => { setSelectedModule(null); setActiveTab('modules'); }}
            className={`w-full flex items-center px-6 py-3 transition-colors text-left ${activeTab === 'modules' && !selectedModule ? 'bg-indigo-50 text-brand-red border-r-4 border-brand-red font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <BookOpen className="mr-3 w-5 h-5 text-brand-red shrink-0" />
            <span className="font-medium text-sm">Բոլոր Դասերը</span>
          </button>
          
          <button
            onClick={() => { setSelectedModule(null); setActiveTab('quest'); }}
            className={`w-full flex items-center px-6 py-3 transition-colors text-left ${activeTab === 'quest' ? 'bg-indigo-50 text-brand-red border-r-4 border-brand-red font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Compass className="mr-3 w-5 h-5 text-brand-red shrink-0" />
            <span className="font-medium text-sm flex items-center justify-between w-full">
              <span>Օրվա Քվեստ</span>
              <span className="bg-brand-gold text-amber-950 text-[9px] font-bold px-1.5 py-0.2 rounded-full">ՆՈՐ</span>
            </span>
          </button>
          
          <button
            onClick={() => { setSelectedModule(null); setActiveTab('profile'); }}
            className={`w-full flex items-center px-6 py-3 transition-colors text-left ${activeTab === 'profile' ? 'bg-indigo-50 text-brand-red border-r-4 border-brand-red font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Trophy className="mr-3 w-5 h-5 text-brand-red shrink-0" />
            <span className="font-medium text-sm">Իմ Պրոֆիլը</span>
          </button>

          <div className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Արագ Անցում</div>
          <div className="space-y-0.5">
            {sections.map((sec) => {
              const isSelected = selectedModule?.id === sec.id;
              const isCompleted = completedModules.includes(sec.id);
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setSelectedModule(sec);
                    setModuleStep('phrases');
                    setActivePhraseId(null);
                  }}
                  className={`w-full flex items-center px-6 py-2 transition-colors text-left text-xs ${isSelected ? 'bg-indigo-50 text-brand-red border-r-4 border-brand-red font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className="mr-3 text-sm">{sec.icon === 'Plane' ? '✈️' : sec.icon === 'Hotel' ? '🏨' : sec.icon === 'Utensils' ? '🍽️' : sec.icon === 'Coffee' ? '☕' : sec.icon === 'ShoppingBag' ? '🛍️' : sec.icon === 'Bus' ? '🚌' : '✨'}</span>
                  <span className="truncate flex-grow">{sec.titleArm}</span>
                  {isCompleted && <span className="ml-1 text-emerald-500 font-bold">✓</span>}
                </button>
              );
            })}
          </div>

          {/* Quest Widget matching theme mock HTML */}
          <div className="px-4 py-4 mt-2">
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <p className="text-orange-700 text-[10px] font-bold uppercase mb-1 tracking-wider">Օրվա Քվեստ</p>
              <p className="text-orange-900 text-xs font-bold leading-tight italic">«Զբոսաշրջիկի Օրը Իսպանիայում»</p>
              <div className="w-full bg-orange-200 h-1.5 mt-3 rounded-full overflow-hidden">
                <div className="bg-orange-500 h-full transition-all duration-300" style={{ width: `${completedModules.length ? (completedModules.length / 12) * 100 : 15}%` }}></div>
              </div>
              <p className="text-[10px] text-orange-600 mt-1">Առաջընթաց՝ {completedModules.length}/12 դաս</p>
            </div>
          </div>
        </nav>

        {/* User profile details at the bottom of the sidebar */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-sm">🇦🇲</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate text-slate-800">Իսպաներենի Ուսանող</p>
              <p className="text-[10px] text-slate-500 truncate">{getLevelName(xp).split('(')[0]}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- Main Viewport (Right Panel) --- */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto bg-brand-offwhite">
        {/* --- Desktop Header / Stats Bar (lg+) --- */}
        <header className="hidden lg:flex h-20 bg-white border-b border-slate-200 px-8 items-center justify-between shrink-0">
          <div className="flex items-center space-x-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Միավորներ</span>
              <span className="text-xl font-black text-brand-red">{xp} XP</span>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Մեդալներ</span>
              <div className="flex space-x-1 items-center h-6">
                {medals.length > 0 ? (
                  medals.slice(0, 3).map((_, idx) => (
                    <span key={idx} title="Մեդալ" className="text-sm">🥇</span>
                  ))
                ) : (
                  <span className="text-slate-300 text-xs italic">Դեռ չկա</span>
                )}
                {medals.length > 3 && <span className="text-xs text-brand-red font-bold font-mono">+{medals.length - 3}</span>}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="bg-rose-50 px-4 py-2 rounded-full border border-rose-100 flex items-center">
              <span className="mr-2">⏱️</span>
              <span className="font-mono font-bold text-rose-600">04:52</span>
            </div>
            {/* Audio Toggle button */}
            <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-150 px-3 py-1.5 rounded-xl shadow-sm">
              <button
                id="btn-toggle-audio-desktop"
                onClick={() => setMuteAudio(!muteAudio)}
                className="p-1 rounded text-gray-500 hover:text-brand-red transition-colors flex items-center gap-1.5 text-xs font-semibold"
                title={muteAudio ? "Միացնել ձայնը" : "Անջատել ձայնը"}
              >
                <Volume2 className={`w-4 h-4 ${muteAudio ? 'text-gray-300 line-through' : 'text-brand-red'}`} />
                <span>{muteAudio ? "Անձայն" : "Աուդիո"}</span>
              </button>
            </div>
          </div>
        </header>

        {/* --- Mobile Custom Navigation Header (Visible under lg) --- */}
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200/85 backdrop-blur shadow-sm lg:hidden shrink-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setSelectedModule(null); setActiveTab('modules'); }}>
              <span className="text-3xl">🇪🇸</span>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-brand-red flex items-center gap-2 tracking-tight">
                  ¡Hola España!
                </h1>
                <p className="text-xs text-gray-500 font-medium">Ինտերակտիվ իսպաներեն զբոսաշրջիկների համար</p>
              </div>
            </div>

            {/* Nav Tabs for mobile */}
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button
                id="tab-modules"
                onClick={() => { setSelectedModule(null); setActiveTab('modules'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${activeTab === 'modules' ? 'bg-white text-brand-red shadow-sm' : 'text-gray-600 hover:text-black'}`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Դասեր</span>
              </button>
              <button
                id="tab-quest"
                onClick={() => { setSelectedModule(null); setActiveTab('quest'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${activeTab === 'quest' ? 'bg-white text-brand-red shadow-sm' : 'text-gray-600 hover:text-black'}`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Քվեստ</span>
              </button>
              <button
                id="tab-profile"
                onClick={() => { setSelectedModule(null); setActiveTab('profile'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${activeTab === 'profile' ? 'bg-white text-brand-red shadow-sm' : 'text-gray-600 hover:text-black'}`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Պրոֆիլ</span>
              </button>
            </div>

            {/* Quick Stats Widget for mobile */}
            <div className="flex items-center gap-3 bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-100 select-none">
              <div className="flex items-center gap-1" title="XP (Փորձի միավորներ)">
                <Zap className="w-4 h-4 text-brand-red fill-current" />
                <span className="font-extrabold text-brand-red text-sm">{xp}</span>
              </div>
              <div className="h-4 w-[1px] bg-amber-200"></div>
              <div className="flex items-center gap-1" title="Մեդալներ">
                <Award className="w-4 h-4 text-brand-gold" />
                <span className="font-extrabold text-amber-950 text-sm">{medals.length}</span>
              </div>
              <div className="h-4 w-[1px] bg-amber-200"></div>
              <button
                id="btn-toggle-audio-mobile"
                onClick={() => setMuteAudio(!muteAudio)}
                className="p-0.5 rounded text-gray-400 hover:text-brand-red transition-colors"
                title={muteAudio ? "Միացնել ձայնը" : "Անջատել ձայնը"}
              >
                <Volume2 className={`w-4 h-4 ${muteAudio ? 'text-gray-300 line-through' : 'text-brand-red'}`} />
              </button>
            </div>
          </div>
        </header>

        {/* --- Rest of Main Content section inside desktop scrollable area --- */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          {selectedModule ? (
            /* --- DETAILED MODULE LESSON SCREEN --- */
            <motion.div
              key="detail-module"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 max-w-4xl mx-auto"
            >
              {// Progress Header bar
              (() => {
                const stepsList = ['phrases', 'dialogue', 'quiz', 'scramble', 'error', 'roleplay', 'complete'];
                const currentIdx = stepsList.indexOf(moduleStep);
                const progressPercentage = ((currentIdx) / (stepsList.length - 1)) * 100;
                return (
                  <div>
                    <div className="h-2 w-full bg-gray-100">
                      <div className="h-full bg-brand-red transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <div className="p-6 bg-brand-red text-white flex items-center justify-between">
                      <button
                        id="btn-back-to-modules"
                        onClick={() => setSelectedModule(null)}
                        className="flex items-center gap-1 hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs font-bold transition"
                      >
                        <ArrowLeft className="w-4 h-4" /> Դասեր
                      </button>
                      <div className="text-center">
                        <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold">{selectedModule.titleEsp}</span>
                        <h2 className="text-lg sm:text-xl font-extrabold">{selectedModule.titleArm}</h2>
                      </div>
                      <div className="text-xs font-bold bg-white/20 px-3 py-1.5 rounded-lg">
                        Քայլ {currentIdx + 1}/7
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Module Content Switcher */}
              <div className="p-6 sm:p-8">
                {moduleStep === 'phrases' && (
                  <div id="step-phrases" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-start gap-3">
                      <BookOpen className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-amber-950">1. Օգտակար բառեր և արտահայտություններ</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Սեղմիր նվագարկման <Volume2 className="inline w-4 h-4 text-brand-red" /> կոճակը՝ ճիշտ իսպաներեն արտասանությունը լսելու համար։
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {selectedModule.phrases.map((phrase) => {
                        const isRevealed = revealedPhrases[phrase.id];
                        return (
                          <div
                            key={phrase.id}
                            onClick={() => {
                              setRevealedPhrases((prev) => ({ ...prev, [phrase.id]: !prev[phrase.id] }));
                            }}
                            className={`p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer select-none ${activePhraseId === phrase.id ? 'border-brand-red bg-indigo-50/50 shadow-md scale-[1.01]' : 'border-gray-100 hover:border-indigo-100 hover:bg-slate-50 bg-white'}`}
                          >
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-3 flex-wrap">
                                <span className="text-xl font-bold text-brand-red tracking-tight leading-none">
                                  {phrase.spanish}
                                </span>
                                {!isRevealed && (
                                  <span className="text-[10px] sm:text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md font-semibold select-none flex items-center gap-1 border border-indigo-100">
                                    👁️ Սեղմել թարգմանության համար
                                  </span>
                                )}
                              </div>
                              {isRevealed && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="space-y-1.5"
                                >
                                  <p className="text-sm text-gray-700 font-medium">{phrase.armenian}</p>
                                  {phrase.pronunciation && (
                                    <p className="text-xs text-gray-500 font-mono">
                                      <span className="text-brand-red">Արտասանություն՝</span> {phrase.pronunciation}
                                    </p>
                                  )}
                                </motion.div>
                              )}
                            </div>
                            <button
                              id={`btn-speak-${phrase.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActivePhraseId(phrase.id);
                                speakSpanish(phrase.spanish, phrase.id);
                              }}
                              className={`p-3 rounded-full transition shrink-0 ${speakingIndex === phrase.id ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-700 hover:bg-brand-red hover:text-white'}`}
                            >
                              <Volume2 className="w-5 h-5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        id="btn-next-to-dialogue"
                        onClick={() => {
                          setModuleStep('dialogue');
                          awardXP(5);
                        }}
                        className="bg-brand-red hover:bg-indigo-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition flex items-center gap-2 text-sm"
                      >
                        Հաջորդը՝ Երկխոսություն <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {moduleStep === 'dialogue' && (
                  <div id="step-dialogue" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                      <h4 className="font-bold text-amber-950">2. Կարճ երկխոսություն իրական կյանքից</h4>
                      <p className="text-sm text-gray-600 mt-1">Ուսումնասիրեք երեք ուղղությամբ ընթացող երկխոսությունը։ Կարող եք լսել յուրաքանչյուր նախադասություն՝ սեղմելով տեքստի վրա:</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4">
                      {selectedModule.dialogue.map((line) => (
                        <div
                          key={line.id}
                          className={`flex gap-3 max-w-[85%] ${line.speaker === 'spaniard' ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-start'}`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${line.speaker === 'spaniard' ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-red text-white'}`}>
                            {line.speaker === 'spaniard' ? 'ES' : 'ARM'}
                          </div>
                          <div
                            onClick={() => speakSpanish(line.spanish, line.id)}
                            className={`p-4 rounded-2xl cursor-pointer hover:shadow transition-all relative ${line.speaker === 'spaniard' ? 'bg-white text-gray-800 border border-gray-100 rounded-tl-none' : 'bg-brand-red text-white rounded-tr-none'}`}
                          >
                            <p className="text-xs font-bold opacity-75 mb-1">{line.speakerNameArm}</p>
                            <p className="font-semibold text-sm sm:text-base leading-snug">{line.spanish}</p>
                            <p className={`text-xs mt-1.5 ${line.speaker === 'spaniard' ? 'text-gray-500' : 'text-indigo-100'}`}>{line.armenian}</p>
                            {speakingIndex === line.id && (
                              <span className="absolute top-2 right-2 flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        id="btn-back-to-phrases"
                        onClick={() => setModuleStep('phrases')}
                        className="border border-gray-200 text-gray-600 font-bold px-6 py-3 rounded-2xl hover:bg-gray-50 transition text-sm"
                      >
                        Հետ
                      </button>
                      <button
                        id="btn-next-to-quiz"
                        onClick={() => {
                          setModuleStep('quiz');
                          setQuizIndex(0);
                          setQuizAnswered(false);
                          setSelectedQuizOption(null);
                          awardXP(5);
                        }}
                        className="bg-brand-red hover:bg-indigo-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition flex items-center gap-2 text-sm"
                      >
                        Հաջորդը՝ Վիկտորինա <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {moduleStep === 'quiz' && (
                  <div id="step-quiz" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                      <h4 className="font-bold text-amber-950">3. Ընտրիր ճիշտ տարբերակը</h4>
                      <p className="text-sm text-gray-600 mt-1">Կարդացեք իրավիճակը և ընտրեք համապատասխան իսպաներեն արտահայտությունը:</p>
                    </div>

                    {(() => {
                      const question = selectedModule.quiz[quizIndex];
                      if (!question) return null;
                      return (
                        <div className="space-y-6">
                          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200/80">
                            <span className="text-xs font-extrabold text-brand-red uppercase">Իրադրություն {quizIndex + 1}-րդ</span>
                            <p className="text-base sm:text-lg font-bold mt-1 text-gray-800 leading-normal">{question.situationArm}</p>
                          </div>

                          <div className="space-y-3">
                            {question.options.map((opt, oIdx) => {
                              let optionStyle = "border-gray-200 bg-white hover:border-brand-red hover:bg-indigo-50/20";
                              if (quizAnswered) {
                                if (oIdx === question.correctIndex) {
                                  optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                                } else if (selectedQuizOption === oIdx) {
                                  optionStyle = "border-rose-500 bg-rose-50 text-rose-950";
                                } else {
                                  optionStyle = "border-gray-100 bg-white opacity-60";
                                }
                              } else if (selectedQuizOption === oIdx) {
                                optionStyle = "border-brand-red bg-indigo-50 text-brand-red font-semibold";
                              }

                              return (
                                <button
                                  key={oIdx}
                                  id={`quiz-option-${oIdx}`}
                                  disabled={quizAnswered}
                                  onClick={() => setSelectedQuizOption(oIdx)}
                                  className={`w-full p-4 rounded-xl border text-left transition-all text-sm sm:text-base flex items-center justify-between gap-4 ${optionStyle}`}
                                >
                                  <span>{opt}</span>
                                  {quizAnswered && oIdx === question.correctIndex && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                                  {quizAnswered && selectedQuizOption === oIdx && oIdx !== question.correctIndex && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>

                          {/* Verification result visual feedback */}
                          {quizAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`p-5 rounded-2xl border ${quizIsCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-950'}`}
                            >
                              <div className="flex items-start gap-2.5">
                                {quizIsCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                                <div>
                                  <h5 className="font-bold text-sm">{quizIsCorrect ? "Ճիշտ է։ Շարունակիր նույն ոգով:" : "Սխալ պատասխան!"}</h5>
                                  <p className="text-xs sm:text-sm mt-1 leading-relaxed">{question.explanationArm}</p>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {/* Action Button */}
                          <div className="flex justify-between pt-2">
                            <button
                              id="btn-quiz-back"
                              onClick={() => setModuleStep('dialogue')}
                              className="border border-gray-200 text-gray-600 font-bold px-6 py-3 rounded-2xl hover:bg-gray-50 transition text-sm"
                            >
                              Հետ
                            </button>

                            {!quizAnswered ? (
                              <button
                                id="btn-quiz-verify"
                                disabled={selectedQuizOption === null}
                                onClick={() => {
                                  const isCorrect = selectedQuizOption === question.correctIndex;
                                  setQuizIsCorrect(isCorrect);
                                  setQuizAnswered(true);
                                  if (isCorrect) {
                                    setQuizScore((s) => s + 1);
                                    awardXP(20);
                                  } else {
                                    awardXP(5);
                                  }
                                }}
                                className={`font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm ${selectedQuizOption === null ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-brand-red hover:bg-indigo-700 text-white'}`}
                              >
                                Ստուգել
                              </button>
                            ) : (
                              <button
                                id="btn-quiz-next"
                                onClick={() => {
                                  if (quizIndex + 1 < selectedModule.quiz.length) {
                                    setQuizIndex((prev) => prev + 1);
                                    setQuizAnswered(false);
                                    setSelectedQuizOption(null);
                                  } else {
                                    // Moving to scramble step
                                    setModuleStep('scramble');
                                    setScrambleIndex(0);
                                    setScrambleAnswer([]);
                                    setScrambleOptions([...selectedModule.wordScramble[0].scrambledWords]);
                                    setScrambleChecked(false);
                                  }
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm flex items-center gap-1.5"
                              >
                                {quizIndex + 1 < selectedModule.quiz.length ? "Հաջորդ հարցը" : "Հաջորդը՝ Բառահավաք"}
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {moduleStep === 'scramble' && (
                  <div id="step-scramble" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                      <h4 className="font-bold text-amber-950">4. Ստեղծիր իսպաներեն արտահայտությունը</h4>
                      <p className="text-sm text-gray-600 mt-1">Սեղմեք բառերին համապատասխան կարգով՝ հայերեն նախադասության թարգմանությունը հավաքելու համար:</p>
                    </div>

                    {(() => {
                      const scramble = selectedModule.wordScramble[scrambleIndex];
                      if (!scramble) return null;
                      return (
                        <div className="space-y-6">
                          <div className="p-5 bg-stone-100 rounded-2xl border border-stone-200 text-center">
                            <span className="text-xs uppercase text-gray-500 font-extrabold">Թարգմանիր հետևյալ նախադասությունը՝</span>
                            <p className="text-lg font-bold text-gray-800 mt-1">{scramble.armenian}</p>
                          </div>

                          {/* Puzzle construction slot */}
                          <div className="min-h-16 p-4 rounded-2xl border-2 border-dashed border-gray-300 bg-white flex flex-wrap gap-2 items-center">
                            {scrambleAnswer.length === 0 ? (
                              <span className="text-gray-400 text-sm">Սեղմեք ներքևի բառերին...</span>
                            ) : (
                              scrambleAnswer.map((word, wIdx) => (
                                <button
                                  key={wIdx}
                                  id={`scramble-answer-${wIdx}`}
                                  disabled={scrambleChecked}
                                  onClick={() => handleRemoveScrambleWord(word, wIdx)}
                                  className="bg-brand-red text-white py-2 px-3.5 rounded-xl font-semibold shadow-sm text-sm hover:bg-indigo-700 transition"
                                >
                                  {word}
                                </button>
                              ))
                            )}
                          </div>

                          {/* Available pool */}
                          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-xs text-stone-500 font-bold block mb-2">Հասանելի բառերի ընտրանի:</span>
                            <div className="flex flex-wrap gap-2.5">
                              {scrambleOptions.map((word, oIdx) => (
                                <button
                                  key={oIdx}
                                  id={`scramble-option-${oIdx}`}
                                  disabled={scrambleChecked}
                                  onClick={() => handleSelectScrambleWord(word, oIdx)}
                                  className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-800 py-2 px-3.5 rounded-xl font-medium shadow-sm text-sm transition"
                                >
                                  {word}
                                </button>
                              ))}
                            </div>
                          </div>

                          {scrambleChecked && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`p-5 rounded-2xl border ${scrambleCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}
                            >
                              <div className="flex items-start gap-2.5">
                                {scrambleCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                                <div>
                                  <h5 className="font-bold text-sm">{scrambleCorrect ? "Հիասքանչ է! Դուք հավաքեցիք ճիշտ արտահայտությունը:" : "Դասավորությունը սխալ է!"}</h5>
                                  <p className="text-xs sm:text-sm mt-1 leading-relaxed">
                                    Ճիշտ արտահայտությունն է՝ <strong className="font-mono text-brand-red">{scramble.correctSpanish}</strong>
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {/* Control actions */}
                          <div className="flex justify-between">
                            <button
                              id="btn-scramble-back"
                              onClick={() => setModuleStep('quiz')}
                              className="border border-gray-200 text-gray-600 font-bold px-6 py-3 rounded-2xl hover:bg-gray-50 transition text-sm"
                            >
                              Հետ
                            </button>

                            <div className="flex gap-2">
                              {scrambleAnswer.length > 0 && !scrambleChecked && (
                                <button
                                  id="btn-scramble-reset"
                                  onClick={() => {
                                    setScrambleAnswer([]);
                                    setScrambleOptions([...scramble.scrambledWords]);
                                  }}
                                  className="border border-gray-200 text-gray-600 font-bold p-3 rounded-2xl hover:bg-gray-50 transition"
                                >
                                  <RefreshCw className="w-4 h-4" />
                                </button>
                              )}

                              {!scrambleChecked ? (
                                <button
                                  id="btn-scramble-verify"
                                  disabled={scrambleAnswer.length === 0}
                                  onClick={() => checkScrambleResult(scramble.correctSpanish)}
                                  className={`font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm ${scrambleAnswer.length === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-brand-red hover:bg-indigo-700 text-white'}`}
                                >
                                  Ստուգել
                                </button>
                              ) : (
                                <button
                                  id="btn-scramble-next"
                                  onClick={() => {
                                    // Move to next error correction exercise
                                    setModuleStep('error');
                                    setErrorIndex(0);
                                    setErrorInput('');
                                    setErrorShowCorrection(false);
                                    setErrorChecked(false);
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm flex items-center gap-1.5"
                                >
                                  Հաջորդը՝ Սխալների ուղղում <ChevronRight className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {moduleStep === 'error' && (
                  <div id="step-error-fix" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                      <h4 className="font-bold text-amber-950">5. Իսպաներենի սխալների ուղղում</h4>
                      <p className="text-sm text-gray-600 mt-1">Տրված նախադասության մեջ կա քերականական կամ բառային սխալ: Փորձեք գրել ճիշտ տարբերակը և կարդացեք բացատրությունը:</p>
                    </div>

                    {(() => {
                      const problem = selectedModule.errorFix[errorIndex];
                      if (!problem) return null;
                      return (
                        <div className="space-y-6">
                          <div className="bg-stone-50 border border-gray-200 p-5 rounded-2xl space-y-2">
                            <span className="text-[11px] font-extrabold px-2.5 py-1 rounded bg-rose-100 text-rose-800 uppercase tracking-widest inline-block">Սխալ նախադասություն`</span>
                            <p className="text-lg font-mono font-bold text-rose-600 tracking-tight">{problem.wrongSpanish}</p>
                            <p className="text-sm text-gray-600">Պահանջվող իմաստը՝ «{problem.armenian}»</p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-600" htmlFor="error-input-field">Ձեր ուղղված տարբերակը`</label>
                            <input
                              id="error-input-field"
                              type="text"
                              value={errorInput}
                              disabled={errorChecked}
                              placeholder="Գրեք ճիշտ նախադասությունը այստեղ..."
                              onChange={(e) => setErrorInput(e.target.value)}
                              className="w-full text-base sm:text-lg border-2 border-gray-300 focus:border-brand-red rounded-xl px-4 py-3 font-semibold focus:outline-none transition leading-normal"
                            />
                            <p className="text-[10px] text-gray-400">Կետադրական նշանները կամ մեծատառերը կարող են տարբերվել</p>
                          </div>

                          {errorShowCorrection && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-amber-50 rounded-2xl border border-amber-200 p-5 space-y-3 text-stone-900"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm text-amber-950">Ուղղում և քերականական կանոն`</span>
                              </div>
                              <div className="space-y-1 bg-white p-3 rounded-xl border border-amber-100">
                                <p className="text-xs text-gray-500">Ճիշտ ձեռագիր տարբերակը`</p>
                                <p className="text-base sm:text-lg font-mono font-black text-emerald-600">{problem.correctSpanish}</p>
                              </div>
                              <p className="text-sm leading-relaxed text-gray-700">{problem.errorExplanationArm}</p>
                            </motion.div>
                          )}

                          {/* Controls */}
                          <div className="flex justify-between">
                            <button
                              id="btn-error-back"
                              onClick={() => setModuleStep('scramble')}
                              className="border border-gray-200 text-gray-600 font-bold px-6 py-3 rounded-2xl hover:bg-gray-50 transition text-sm"
                            >
                              Հետ
                            </button>

                            <div className="flex gap-2">
                              {!errorChecked ? (
                                <>
                                  <button
                                    id="btn-error-skip"
                                    onClick={() => {
                                      setErrorChecked(true);
                                      setErrorShowCorrection(true);
                                      awardXP(5);
                                    }}
                                    className="border border-amber-500 text-amber-700 font-bold px-5 py-3 rounded-2xl hover:bg-amber-50 transition text-sm"
                                  >
                                    Ցույց տալ ճիշտը
                                  </button>
                                  <button
                                    id="btn-error-submit"
                                    disabled={!errorInput.trim()}
                                    onClick={() => handleCheckErrorFix(problem.correctSpanish)}
                                    className={`font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm ${!errorInput.trim() ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-brand-red hover:bg-indigo-700 text-white'}`}
                                  >
                                    Ստուգել
                                  </button>
                                </>
                              ) : (
                                <button
                                  id="btn-error-next"
                                  onClick={() => {
                                    // Launching interactive roleplay!
                                    setModuleStep('roleplay');
                                    startRoleplay(selectedModule);
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm flex items-center gap-1.5"
                                >
                                  Անցնել Դերախաղին <ChevronRight className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* --- Branching Interactive Roleplay Step --- */}
                {moduleStep === 'roleplay' && (
                  <div id="step-roleplay" className="space-y-6">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-start gap-3">
                      <UserCheck className="w-5 h-5 text-brand-red mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-bold text-amber-950">6. Դերախաղ՝ Խոսակցություն իսպանացու հետ</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Մենք նախաձեռնում ենք երկխոսություն: Դուք խաղում եք իսպանացի զբոսաշրջիկի դերը: Կարդացեք, լսեք և ընտրեք Ձեր պատասխանը:
                        </p>
                      </div>
                    </div>

                    <div className="border border-gray-100 p-4 sm:p-6 bg-stone-50 rounded-2xl space-y-3 max-h-96 overflow-y-auto">
                      {rpHistory.map((entry, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-2.5 max-w-[85%] ${entry.speaker === 'spaniard' ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${entry.speaker === 'spaniard' ? 'bg-amber-200 text-amber-950' : 'bg-brand-red text-white'}`}>
                            {entry.speaker === 'spaniard' ? 'ES' : 'ARM'}
                          </div>
                          <div>
                            <div className={`p-4 rounded-2xl shadow-sm ${entry.speaker === 'spaniard' ? 'bg-white border text-gray-800' : 'bg-brand-red text-white'}`}>
                              <p className="text-sm font-bold tracking-tight">{entry.text}</p>
                              <p className={`text-xs mt-1 ${entry.speaker === 'spaniard' ? 'text-gray-500' : 'text-stone-100'}`}>{entry.translation}</p>
                            </div>
                            {entry.feedback && (
                              <p className="text-[11px] text-amber-700 italic mt-1 font-medium bg-amber-50 px-2.5 py-1 rounded border border-amber-100/50">
                                💡 {entry.feedback}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Options choice panel */}
                    {!rpIsEnded ? (
                      <div className="space-y-2 pt-2">
                        <span className="text-xs text-gray-500 font-bold block mb-1">Ընտրեք Ձեր հաջորդ արտահայտությունը`</span>
                        {(() => {
                          const currentNode = selectedModule.roleplay.nodes[rpNodeId];
                          if (!currentNode) return null;
                          return currentNode.touristOptions.map((opt) => {
                            const isOptionRevealed = revealedOptionIds[`rp-${opt.id}`];
                            return (
                              <button
                                key={opt.id}
                                id={`roleplay-option-${opt.id}`}
                                onClick={() => chooseRoleplayOption(opt, selectedModule)}
                                className="w-full p-4 rounded-xl border border-gray-200 hover:border-brand-red hover:bg-brand-offwhite text-left transition-all text-xs sm:text-sm flex flex-col gap-1 relative group"
                              >
                                <div className="flex justify-between items-start w-full gap-2">
                                  <span className="font-bold text-brand-red group-hover:underline text-sm sm:text-base leading-snug">{opt.textSpanish}</span>
                                  <span
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setRevealedOptionIds((prev) => ({ ...prev, [`rp-${opt.id}`]: !prev[`rp-${opt.id}`] }));
                                    }}
                                    className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold px-2.5 py-1 rounded select-none cursor-pointer shrink-0 border border-indigo-100/55"
                                  >
                                    {isOptionRevealed ? "🙈 Թաքցնել" : "👁️ Թարգմանել"}
                                  </span>
                                </div>
                                {isOptionRevealed && (
                                  <motion.span
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="text-xs text-gray-600 font-medium mt-1 block"
                                  >
                                    {opt.textArm}
                                  </motion.span>
                                )}
                              </button>
                            );
                          });
                        })()}
                      </div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3"
                      >
                        <Trophy className="w-12 h-12 text-brand-gold mx-auto animate-bounce" />
                        <h4 className="text-lg font-black text-emerald-950">Ավարտվեց և հաջողվեց!</h4>
                        <p className="text-sm text-emerald-800 max-w-md mx-auto">
                          Շնորհավորում ենք: Դուք բարեհաջող ավարտեցիք դերային խաղի խոսակցությունը տեղական իսպանացու հետ և վաստակեցիք լրացուցիչ միավորներ:
                        </p>
                        <p className="font-bold text-emerald-950 text-sm">Վաստակած խոսակցական միավորներ՝ +{rpPoints} XP</p>
                      </motion.div>
                    )}

                    {/* Controls */}
                    <div className="flex justify-between pt-2">
                      <button
                        id="btn-roleplay-back"
                        disabled={rpHistory.length <= 1}
                        onClick={() => {
                          setErrorChecked(false);
                          setErrorShowCorrection(false);
                          setModuleStep('error');
                        }}
                        className={`border border-gray-200 font-bold px-6 py-3 rounded-2xl hover:bg-gray-50 transition text-sm ${rpHistory.length <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        Հետ
                      </button>

                      {rpIsEnded && (
                        <button
                          id="btn-roleplay-next"
                          onClick={() => {
                            setModuleStep('complete');
                            setCompletedModules((prev) => {
                              if (prev.includes(selectedModule.id)) return prev;
                              return [...prev, selectedModule.id];
                            });
                            awardXP(60);
                          }}
                          className="bg-brand-red hover:bg-indigo-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md transition text-sm"
                        >
                          Շարունակել <ChevronRight className="w-4 h-4 inline-block" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Module Complete/Finish screen */}
                {moduleStep === 'complete' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    id="step-complete"
                    className="text-center py-8 space-y-6 max-w-md mx-auto"
                  >
                    <div className="w-20 h-20 bg-amber-150 text-brand-gold rounded-full flex items-center justify-center mx-auto shadow-md border-2 border-brand-gold outline-dashed outline-2 outline-offset-4 outline-brand-gold animate-spin-slow">
                      <Award className="w-12 h-12 text-brand-red" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-black text-brand-red">Felicidades!</h3>
                      <p className="text-base font-bold text-gray-800">Դուք ամբողջությամբ անցաք «{selectedModule.titleArm}» դասը:</p>
                      <p className="text-sm text-gray-500">Այժմ դուք տիրապետում եք այս զբոսաշրջային իրավիճակի անհրաժեշտ բոլոր արտահայտություններին և պատասխաններին:</p>
                    </div>

                    <div className="bg-gradient-to-tr from-indigo-50 to-amber-50 p-5 rounded-2xl border border-indigo-100 flex items-center justify-around">
                      <div className="text-center">
                        <span className="text-xs text-gray-500 block">Միավորներ</span>
                        <span className="text-2xl font-black text-brand-red font-mono">+60 XP</span>
                      </div>
                      <div className="h-10 w-[1px] bg-indigo-200"></div>
                      <div className="text-center">
                        <span className="text-xs text-gray-500 block">Ձեր Կարգավիճակը</span>
                        <span className="text-sm font-bold text-amber-950">{getLevelName(xp + 60)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        id="btn-finish-lesson"
                        onClick={() => {
                          setSelectedModule(null);
                          setActiveTab('modules');
                        }}
                        className="w-full bg-brand-red hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-md transition"
                      >
                        Վերադառնալ դասերի ցանկ
                      </button>
                      <button
                        id="btn-route-to-quest"
                        onClick={() => {
                          setSelectedModule(null);
                          setActiveTab('quest');
                        }}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-amber-950 font-black py-4 rounded-2xl transition shadow-sm"
                      >
                        Փորձարկել գիտելիքը Օրվա Քվեստում
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : activeTab === 'modules' ? (
            /* --- LEARNING DASHBOARD MODULE LIST --- */
            <motion.div
              key="modules-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <span className="px-3.5 py-1 text-xs font-bold bg-rose-100 text-brand-red rounded-full uppercase tracking-wider">A1-A2 Զբոսաշրջային Խոսակցական Կուրս</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-red tracking-tight leading-none">
                  Ի՞նչ իրավիճակ կցանկանաք սովորել այսօր։
                </h2>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
                  Կատարեք 12 մասնագիտացված դասերը, պատասխանեք հարցերին, անցեք երկխոսությունները, ուղղեք սխալները և պատրաստվեք Իսպանիա մեկնելուն:
                </p>
              </div>

              {/* Grid of Modules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map((sec, sIdx) => {
                  const isCompleted = completedModules.includes(sec.id);
                  return (
                    <motion.div
                      key={sec.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: sIdx * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      className={`rounded-3xl p-6 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden ${isCompleted ? 'ring-2 ring-emerald-500/50' : ''}`}
                    >
                      {isCompleted && (
                        <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                          Անցած
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white flex items-center justify-center shadow-sm">
                          {getIcon(sec.icon, "w-6 h-6")}
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="text-lg font-extrabold text-stone-900">{sec.titleArm}</h3>
                            <span className="text-xs text-gray-400 font-mono font-bold">({sec.titleEsp})</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                            {sec.descriptionArm}
                          </p>
                        </div>
                      </div>

                      {/* Phrases statistics */}
                      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-semibold gap-2">
                        <span>{sec.phrases.length} կարևոր արտահայտություն</span>
                        <span>{sec.quiz.length} վարժություն</span>
                      </div>

                      <div className="mt-4 pt-1">
                        <button
                          id={`btn-start-module-${sec.id}`}
                          onClick={() => {
                            setSelectedModule(sec);
                            setModuleStep('phrases');
                            setActivePhraseId(null);
                          }}
                          className={`w-full py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition ${isCompleted ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200' : 'bg-brand-red hover:bg-red-700 text-white shadow-sm'}`}
                        >
                          {isCompleted ? "Կրկնել դասը" : "Սկսել դասը"}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : activeTab === 'quest' ? (
            /* --- TOURIST'S DAY IN SPAIN QUEST VIEW --- */
            <motion.div
              key="quest-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              {questState === 'intro' && (
                <div id="quest-intro" className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 text-center space-y-6">
                  <div className="w-20 h-20 bg-amber-50 text-brand-gold rounded-full flex items-center justify-center mx-auto border-2 border-brand-gold shadow">
                    <Compass className="w-12 h-12 text-brand-red animate-spin-slow" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3.5 py-1 text-xs font-bold bg-amber-100 text-amber-955 rounded-full uppercase tracking-wider">Ռադիո Քվեստ</span>
                    <h2 className="text-2xl sm:text-3xl font-black text-brand-red">Մինի-Քվեստ՝ «Զբոսաշրջիկի Օրը Իսպանիայում»</h2>
                    <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
                      Դուք պատրաստվո՞ւմ եք անցնել ռեալ զբոսաշրջիկի ամբողջական մեկ օրը Իսպանիայում։ Օդանավակայանից մինչև ավտոբուս՝ տարբեր իրավիճակային մարտահրավերներով։
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border border-gray-100 p-4 rounded-2xl bg-gray-50 sm:divide-x sm:divide-gray-200">
                    <div className="text-center">
                      <Heart className="w-5 h-5 text-brand-red mx-auto mb-1" />
                      <span className="text-[11px] text-gray-400 block font-bold">ԷՆԵՐԳԻԱ</span>
                      <span className="text-sm font-black text-slate-800">100 HP</span>
                    </div>
                    <div className="text-center">
                      <DollarSign className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                      <span className="text-[11px] text-gray-400 block font-bold">ԲՅՈՒՋԵ</span>
                      <span className="text-sm font-black text-slate-800">€100</span>
                    </div>
                    <div className="text-center">
                      <Award className="w-5 h-5 text-brand-gold mx-auto mb-1" />
                      <span className="text-[11px] text-gray-400 block font-bold">ՊԱՐԳԵՎ</span>
                      <span className="text-sm font-black text-slate-800">Գրանդ Մեդալ</span>
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-xl text-left border border-amber-200 text-xs text-amber-900 space-y-1">
                    <p className="font-bold">⚠️ Կանոններ`</p>
                    <p>• Ճիշտ պատասխանները կվերականգնեն էներգիան կամ կավելացնեն XP միավորներ:</p>
                    <p>• Սխալ պատասխանները կխլեն Ձեր էներգիան (HP) կամ բյուջեն:</p>
                  </div>

                  <button
                    id="btn-start-quest"
                    onClick={startQuest}
                    className="w-full sm:w-auto bg-brand-red hover:bg-red-700 text-white font-black px-10 py-4 rounded-2xl shadow-md transition"
                  >
                    Սկսել Ճանապարհորդությունը ✈️
                  </button>
                </div>
              )}

              {questState === 'playing' && (
                <div id="quest-playing" className="space-y-6">
                  {/* Stats Progress indicators */}
                  <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex items-center justify-around gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-5 h-5 text-brand-red" />
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">ԷՆԵՐԳԻԱ</span>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-red transition-all" style={{ width: `${questEnergy}%` }}></div>
                          </div>
                          <span className="text-xs font-black">{questEnergy}/100</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-5 h-5 text-emerald-600" />
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">ԲՅՈՒՋԵ</span>
                        <span className="text-sm font-black text-gray-800">€{questBudget}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Award className="w-5 h-5 text-brand-gold" />
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">ՎԱՍՏԱԿԱԾ XP</span>
                        <span className="text-sm font-black text-gray-800">+{questXP} XP</span>
                      </div>
                    </div>
                  </div>

                  {/* Present Quest Step Card */}
                  {(() => {
                    const step = questSteps[questIndex];
                    if (!step) return null;
                    return (
                      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                        {/* Interactive Step Header */}
                        <div className="p-5 bg-stone-900 text-white flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-red text-white flex items-center justify-center">
                            {getIcon(step.icon, "w-5 h-5")}
                          </div>
                          <div>
                            <span className="text-brand-gold text-xs font-black uppercase tracking-wider">{step.locationArm}</span>
                            <h3 className="font-extrabold text-base sm:text-lg">{step.titleArm}</h3>
                          </div>
                        </div>

                        {/* Narrative body */}
                        <div className="p-6 sm:p-8 space-y-6">
                          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-medium">
                              {step.narrativeArm}
                            </p>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-start gap-1.5 text-brand-red">
                              <HelpCircle className="w-5 h-5 mt-0.5 shrink-0" />
                              <h4 className="font-extrabold text-stone-900 text-sm sm:text-base">{step.challengeArm}</h4>
                            </div>

                            <div className="space-y-3">
                              {step.options.map((opt, oIdx) => {
                                let optStyle = "border-gray-100 hover:border-brand-red hover:bg-amber-50/20";
                                if (selectedQuestOptionIndex !== null) {
                                  if (opt.isCorrect) {
                                    optStyle = "border-emerald-600 bg-emerald-50 text-emerald-950 font-bold";
                                  } else if (selectedQuestOptionIndex === oIdx) {
                                    optStyle = "border-rose-500 bg-rose-50 text-rose-950";
                                  } else {
                                    optStyle = "opacity-50 border-gray-100 bg-white";
                                  }
                                }

                                const isOptionRevealed = revealedOptionIds[`quest-${oIdx}`] || selectedQuestOptionIndex !== null;

                                return (
                                  <button
                                    key={oIdx}
                                    id={`quest-opt-${oIdx}`}
                                    disabled={selectedQuestOptionIndex !== null}
                                    onClick={() => chooseQuestOption(step, oIdx)}
                                    className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col gap-1 relative ${optStyle}`}
                                  >
                                    <div className="flex justify-between items-start w-full gap-2">
                                      <span className="font-bold text-brand-red text-sm sm:text-base leading-snug">{opt.textSpanish}</span>
                                      {selectedQuestOptionIndex === null && (
                                        <span
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setRevealedOptionIds((prev) => ({ ...prev, [`quest-${oIdx}`]: !prev[`quest-${oIdx}`] }));
                                          }}
                                          className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold px-2.5 py-1 rounded select-none cursor-pointer shrink-0 border border-indigo-100/55"
                                        >
                                          {isOptionRevealed ? "🙈 Թաքցնել" : "👁️ Թարգմանել"}
                                        </span>
                                      )}
                                    </div>
                                    {isOptionRevealed && (
                                      <motion.span
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="text-xs text-gray-600 font-semibold mt-1 block"
                                      >
                                        {opt.textArm}
                                      </motion.span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {selectedQuestOptionIndex !== null && questFeedback && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`p-5 rounded-2xl border ${step.options[selectedQuestOptionIndex].isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}
                            >
                              <p className="text-sm leading-relaxed">{questFeedback}</p>
                              <div className="flex gap-4 mt-2.5 text-xs font-black">
                                <span className={step.options[selectedQuestOptionIndex].energyImpact >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                                  Էներգիա՝ {step.options[selectedQuestOptionIndex].energyImpact >= 0 ? '+' : ''}{step.options[selectedQuestOptionIndex].energyImpact}
                                </span>
                                {step.options[selectedQuestOptionIndex].budgetImpact !== 0 && (
                                  <span className="text-amber-900">
                                    Բյուջե` {step.options[selectedQuestOptionIndex].budgetImpact}€
                                  </span>
                                )}
                                <span className="text-emerald-700">Փորձ՝ +{step.options[selectedQuestOptionIndex].xpReward} XP</span>
                              </div>
                            </motion.div>
                          )}

                          {/* Action Advance */}
                          {selectedQuestOptionIndex !== null && (
                            <div className="flex justify-end">
                              <button
                                id="btn-quest-advance"
                                onClick={advanceQuest}
                                className="bg-brand-red hover:bg-red-700 text-white font-black px-8 py-3 rounded-2xl shadow-md transition text-xs uppercase"
                              >
                                {questIndex + 1 < questSteps.length ? "Հաջորդ իրադրություն" : "Ավարտել Քվեստը"}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {questState === 'failed' && (
                <div id="quest-failed" className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 text-center space-y-6">
                  <div className="w-20 h-20 bg-rose-50 text-brand-red rounded-full flex items-center justify-center mx-auto border-2 border-rose-200 shadow">
                    <RefreshCw className="w-12 h-12 text-brand-red" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-black text-brand-red">Դուք ուժասպառ եղաք:</h2>
                    <p className="text-sm text-gray-500 max-w-sm mx-auto">
                      Իսպանիայում զբոսնելը շատ էներգիա է պահանջում: Դուք սխալ արտահայտություններ օգտագործեցիք, և Ձեր էներգիան (HP) հավասարվեց 0-ի:
                    </p>
                  </div>

                  <div className="flex justify-center gap-3">
                    <button
                      id="btn-retry-quest"
                      onClick={startQuest}
                      className="bg-brand-red hover:bg-red-700 text-white font-black px-8 py-3 rounded-2xl transition"
                    >
                      Փորձել նորից
                    </button>
                    <button
                      id="btn-quit-quest"
                      onClick={() => setActiveTab('modules')}
                      className="border border-gray-200 text-gray-500 hover:bg-gray-50 font-bold px-8 py-3 rounded-2xl transition"
                    >
                      Գնալ դասերին
                    </button>
                  </div>
                </div>
              )}

              {questState === 'victory' && (
                <div id="quest-victory" className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 text-center space-y-6">
                  <div className="w-20 h-20 bg-amber-50 text-brand-gold rounded-full flex items-center justify-center mx-auto border-2 border-brand-gold shadow">
                    <Trophy className="w-12 h-12 text-brand-red animate-bounce" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full tracking-widest uppercase block w-max mx-auto">Գերազանց</span>
                    <h2 className="text-3xl font-black text-brand-red">Անցաք Իսպանիայի Քվեստը!</h2>
                    <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
                      Շնորհավորում ենք: Դուք հաջողությամբ անցաք ամբողջական զբոսաշրջային օրը Իսպանիայում` դրսևորելով գերազանց իսպաներենի գիտելիքներ:
                    </p>
                  </div>

                  {/* Summary of victory stats */}
                  <div className="grid grid-cols-2 gap-4 border border-rose-150 p-4 rounded-xl bg-orange-50/40">
                    <div>
                      <span className="text-xs text-brand-red block leading-none font-bold">Մնացած էներգիա</span>
                      <span className="text-xl font-mono font-black">{questEnergy} HP</span>
                    </div>
                    <div>
                      <span className="text-xs text-brand-red block leading-none font-bold">Մնացած Բյուջե</span>
                      <span className="text-xl font-mono font-black">€{questBudget}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left max-w-md mx-auto flex items-center gap-3">
                    <Award className="w-10 h-10 text-brand-gold shrink-0" />
                    <div>
                      <h5 className="font-extrabold text-amber-950 text-sm">Նոր մեդալ է ավելացվել:</h5>
                      <p className="text-xs text-gray-600">Դուք ստացաք «Իսպանիայի Փորձագետ (Քվեստի հաղթող)» պատվավոր ոսկե մեդալը:</p>
                    </div>
                  </div>

                  <div className="flex justify-center gap-3">
                    <button
                      id="btn-return-modules"
                      onClick={() => setActiveTab('modules')}
                      className="bg-brand-red hover:bg-red-700 text-white font-black px-8 py-4 rounded-2xl transition shadow"
                    >
                      Անցնել նոր դասերի
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            /* --- DETAILED PROFILE AND ACHIEVEMENTS VIEW --- */
            <motion.div
              key="profile-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
                <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
                  <div className="w-16 h-16 rounded-full bg-brand-red text-white flex items-center justify-center text-3xl font-black">
                    {xp > 400 ? '👨‍✈️' : '🧑‍աք'}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-brand-red leading-none">Իսպաներենի Ուսանող</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 font-semibold">{getLevelName(xp)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150">
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Ընդհանուր XP</span>
                    <span className="text-xl sm:text-2xl font-black text-brand-red font-mono block mt-1">{xp}</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150">
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Անցած Դասեր</span>
                    <span className="text-xl sm:text-2xl font-black text-brand-red font-mono block mt-1">{completedModules.length}/12</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150">
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Մեդալներ</span>
                    <span className="text-xl sm:text-2xl font-black text-brand-gold font-mono block mt-1">{medals.length}</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150">
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Ընթացք</span>
                    <span className="text-xl sm:text-2xl font-black text-brand-red font-mono block mt-1">
                      {Math.round((completedModules.length / 12) * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Achievements & medals pool */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-2 text-brand-red">
                  <Award className="w-6 h-6 text-brand-gold" />
                  <h4 className="text-lg font-black text-stone-900">Ձեռքբերված Պատվավոր Մեդալներ</h4>
                </div>

                {medals.length === 0 ? (
                  <div className="p-6 text-center border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 text-sm">
                    Դուք դեռ մեդալներ չունեք: Անցեք դասերը կամ հաղթահարեք Օրվա Քվեստը՝ առաջին մեդալը վաստակելու համար:
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {medals.map((medal, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 flex items-center gap-3"
                      >
                        <Trophy className="w-8 h-8 text-brand-gold shrink-0" />
                        <div>
                          <p className="text-xs uppercase text-amber-900 font-extrabold">Ոսկե Մեդալ</p>
                          <p className="text-sm font-bold text-gray-800">{medal}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Reset controls */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-left">
                  <h5 className="font-bold text-sm text-stone-900">Զրոյացնել Անձնական Տվյալները</h5>
                  <p className="text-xs text-gray-400">Կջնջվեն Ձեր բոլոր միավորները, անցած դասերն ու մեդալները ընդմիշտ</p>
                </div>
                <button
                  id="btn-confirm-reset"
                  onClick={resetAllAppProgress}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-black px-6 py-3 rounded-2xl text-xs transition border border-rose-200"
                >
                  Ջնջել Առաջընթացը
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- Footer Accent --- */}
      <footer className="bg-white border-t border-gray-150 py-6 mt-12 shrink-0">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-gray-400 font-semibold">
            ¡Hola España! © 2026 • Ինտերակտիվ ուսումնական հավելված
          </p>
          <p className="text-[10px] text-gray-400">
            Արտաշարժիչը նախատեսված է Իսպանիա մեկնող հայ զբոսաշրջիկների համար։
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
