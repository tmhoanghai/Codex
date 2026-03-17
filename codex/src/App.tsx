import { useState, useEffect } from 'react';
import { useGameStore, PERKS } from './store/gameStore';
import { ALL_LESSONS, CATEGORIES, Lesson } from './data/lessons';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import SortVisualizer from './components/SortVisualizer';
import GraphVisualizer from './components/GraphVisualizer';
import PrefixSumVisualizer from './components/PrefixSumVisualizer';
import FrequencyVisualizer from './components/FrequencyVisualizer';
import SearchVisualizer from './components/SearchVisualizer';
import DragDropCode from './components/DragDropCode';
import CodeWalker from './components/CodeWalker';
import LoadingScreen from './components/LoadingScreen';
import Onboarding from './components/Onboarding';
import MainMenu from './components/MainMenu';
import Roadmap from './components/Roadmap';
import { Code2, Trophy, Star, Zap, CheckCircle2, Play, ChevronRight, BookOpen, Brain, Terminal, Menu, X, HelpCircle, Lightbulb, Flame, ArrowLeft, Eye, Settings, Volume2, VolumeX, Calendar, Gift } from 'lucide-react';
import { audioManager } from './utils/audio';
import Editor from '@monaco-editor/react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

type ViewState = 'loading' | 'onboarding' | 'menu' | 'roadmap' | 'lesson' | 'perks';

import { Header } from './components/Header';
import { YouTubeMusicPlayer } from './components/YouTubeMusicPlayer';

const LOADING_TIPS = [
  "C++ được phát triển bởi Bjarne Stroustrup tại Bell Labs.",
  "Dấu chấm phẩy (;) là bắt buộc sau mỗi câu lệnh trong C++.",
  "Hàm main() là điểm bắt đầu của mọi chương trình C++.",
  "Sử dụng 'endl' để xuống dòng và xóa bộ đệm (flush buffer).",
  "Biến 'int' dùng để lưu trữ số nguyên, 'double' dùng cho số thực.",
  "Mảng trong C++ luôn bắt đầu từ chỉ số 0.",
  "Đệ quy là khi một hàm tự gọi chính nó.",
  "Luôn giải phóng bộ nhớ động để tránh rò rỉ bộ nhớ.",
  "C++ là ngôn ngữ nền tảng của nhiều game engine nổi tiếng như Unreal Engine.",
  "Học C++ giúp bạn hiểu sâu hơn về cách máy tính hoạt động."
];

export default function App() {
  const [view, setView] = useState<ViewState>('loading');
  const [activeLessonId, setActiveLessonId] = useState<string>(ALL_LESSONS[0].id);
  const [activeTab, setActiveTab] = useState<'theory' | 'quiz' | 'practice'>('theory');
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);

  const [bossHealth, setBossHealth] = useState(100);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showDailyReward, setShowDailyReward] = useState(false);

  const [showExplanation, setShowExplanation] = useState(false);
  const [showSimpleExplanation, setShowSimpleExplanation] = useState(false);
  const [showRunOutput, setShowRunOutput] = useState(false);

  // Reset states when lesson changes
  useEffect(() => {
    setShowExplanation(false);
    setShowSimpleExplanation(false);
    setShowRunOutput(false);
    setActiveTab('theory');
    setActivePracticeId(null);
  }, [activeLessonId]);

  // Reset simple explanation when lesson changes
  useEffect(() => {
    setShowSimpleExplanation(false);
  }, [activeLessonId]);

  const {
    userName, level, exp, maxExp, perks, rank, streak, combo,
    completedLessons, completedQuizzes, completedPractices,
    showLevelUp, newPerk, closeLevelUpModal, addExp,
    markLessonCompleted, markQuizCompleted, markPracticeCompleted, checkStreak, isLessonFullyCompleted,
    isMuted, musicVolume, sfxVolume, toggleMute, setMusicVolume, setSfxVolume,
    dailyQuests, claimQuestReward,
    avatars, selectedAvatar, unlockedAvatars, achievements, selectAvatar, claimAchievementReward,
    lastDailyRewardDate, claimDailyReward,
    perks: ownedPerks, equippedPerks, toggleEquipPerk
  } = useGameStore();

  const [showPerkModal, setShowPerkModal] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    if (lastDailyRewardDate !== today && view === 'menu') {
      setShowDailyReward(true);
    }
  }, [lastDailyRewardDate, view]);

  useEffect(() => {
    checkStreak();
  }, [checkStreak]);

  useEffect(() => {
    // Music volume is handled by YouTubeMusicPlayer
  }, [musicVolume]);

  useEffect(() => {
    // Mute is handled by YouTubeMusicPlayer
  }, [isMuted]);

  useEffect(() => {
    if (showLevelUp) {
      audioManager.playSfx('levelUp');
    }
  }, [showLevelUp]);

  const activeLesson = ALL_LESSONS.find(l => l.id === activeLessonId) || ALL_LESSONS[0];

  const handleUnderstand = () => {
    if (!completedLessons.includes(activeLesson.id)) {
      audioManager.playSfx('correct');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    markLessonCompleted(activeLesson.id);
    setActiveTab('quiz');
  };

  const handleNavigate = (newView: 'lesson' | 'roadmap' | 'perks') => {
    if (newView === 'lesson') {
      // Find the first uncompleted lesson
      const currentLessonIndex = ALL_LESSONS.findIndex(l => !isLessonFullyCompleted(l.id));
      const lessonToLoad = currentLessonIndex !== -1 ? ALL_LESSONS[currentLessonIndex] : ALL_LESSONS[ALL_LESSONS.length - 1];
      setActiveLessonId(lessonToLoad.id);
      setActiveTab('theory');
    }
    setView(newView);
  };

  if (view === 'loading') {
    return <LoadingScreen onComplete={() => setView(userName ? 'menu' : 'onboarding')} />;
  }

  if (view === 'onboarding') {
    return <Onboarding onComplete={() => setView('menu')} />;
  }

  if (view === 'menu') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <Header />
        <div className="flex-1 flex overflow-hidden">
          <YouTubeMusicPlayer />
          <MainMenu 
            onStart={() => {
              const currentLessonIndex = ALL_LESSONS.findIndex(l => !isLessonFullyCompleted(l.id));
              const currentLesson = currentLessonIndex !== -1 ? ALL_LESSONS[currentLessonIndex] : ALL_LESSONS[ALL_LESSONS.length - 1];
              setActiveLessonId(currentLesson.id);
              setActiveTab('theory');
              setView('lesson');
            }} 
            onRoadmap={() => setView('roadmap')}
            onPerks={() => setView('perks')}
          />
        </div>
      </div>
    );
  }

  if (view === 'roadmap') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <Header />
        <div className="flex-1 flex overflow-hidden">
          <YouTubeMusicPlayer />
          <Roadmap 
            onBack={() => setView('menu')} 
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              setActiveTab('theory');
              setView('lesson');
            }} 
          />
        </div>
      </div>
    );
  }

  if (view === 'perks') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <Header />
        <YouTubeMusicPlayer />
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#161b22]">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('menu')} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Zap className="text-yellow-500" /> Kho Perk Của Bạn
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-indigo-500/10 px-4 py-2 rounded-xl border border-indigo-500/20">
            <span className="text-xs font-bold text-indigo-300 uppercase">Đã trang bị:</span>
            <span className="text-lg font-black text-white">{equippedPerks.length}/3</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {equippedPerks.map(perkId => {
                const perk = PERKS.find(p => p.id === perkId);
                if (!perk) return null;
                return (
                  <motion.div 
                    layoutId={perkId}
                    key={perkId} 
                    className={cn("p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-500/5 relative group overflow-hidden")}
                  >
                    <div className="absolute top-0 right-0 p-2">
                      <CheckCircle2 size={20} className="text-emerald-500" />
                    </div>
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", perk.color)}>
                      <Zap size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-white mb-1">{perk.name}</h3>
                    <p className="text-xs text-gray-400 mb-4">{perk.description}</p>
                    <button 
                      onClick={() => toggleEquipPerk(perkId)}
                      className="w-full py-2 bg-gray-800 hover:bg-red-900/30 text-gray-400 hover:text-red-400 text-xs font-bold rounded-lg transition-all border border-gray-700 hover:border-red-900/50"
                    >
                      Tháo xuống
                    </button>
                  </motion.div>
                );
              })}
              {Array.from({ length: 3 - equippedPerks.length }).map((_, i) => (
                <div key={i} className="border-2 border-dashed border-gray-800 rounded-2xl p-4 flex flex-col items-center justify-center text-gray-600 min-h-[160px]">
                  <Zap size={24} className="mb-2 opacity-20" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-40">Ô Trống</span>
                </div>
              ))}
            </div>

            <hr className="border-gray-800 mb-8" />

            <h2 className="text-xl font-bold text-white mb-6">Tất cả Perk sở hữu ({ownedPerks.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {PERKS.map((perk) => {
                const isOwned = ownedPerks.includes(perk.id);
                const isEquipped = equippedPerks.includes(perk.id);
                
                return (
                  <div 
                    key={perk.id} 
                    className={cn(
                      "p-5 rounded-2xl border-2 transition-all relative",
                      isEquipped ? "border-emerald-500 bg-emerald-500/5 scale-[0.98] opacity-50" : 
                      isOwned ? "border-gray-800 hover:border-gray-600 bg-[#161b22] hover:scale-[1.02]" : 
                      "border-gray-900 bg-gray-900/50 opacity-30 grayscale"
                    )}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={cn("px-2 py-0.5 rounded text-[8px] font-black uppercase text-white", perk.color)}>
                        {perk.rarity}
                      </span>
                      {isEquipped && <span className="text-[10px] font-bold text-emerald-500 uppercase">Đang dùng</span>}
                    </div>
                    <h3 className="font-bold text-white text-sm mb-1">{perk.name}</h3>
                    <p className="text-[11px] text-gray-400 leading-relaxed mb-4">{perk.description}</p>
                    
                    {isOwned && !isEquipped && (
                      <button 
                        onClick={() => {
                          toggleEquipPerk(perk.id);
                          audioManager.playSfx('click');
                        }}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-indigo-900/20"
                      >
                        Trang bị
                      </button>
                    )}
                    {!isOwned && (
                      <div className="text-[10px] font-bold text-gray-600 text-center py-2 border border-gray-800 rounded-xl">
                        CHƯA MỞ KHÓA
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <YouTubeMusicPlayer />
        {/* MAIN CONTENT FOR LESSON */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Top Navigation */}
          <div className="flex items-center justify-between border-b border-gray-800 bg-[#161b22] px-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setView('menu')} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div className="flex overflow-x-auto">
                <button
                  data-tab="theory"
                  onClick={() => setActiveTab('theory')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'theory' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <BookOpen size={16} /> Lý thuyết
                </button>
                <button
                  data-tab="quiz"
                  onClick={() => setActiveTab('quiz')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'quiz' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <Brain size={16} /> Trắc nghiệm
                </button>
                <button
                  data-tab="practice"
                  onClick={() => setActiveTab('practice')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'practice' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <Terminal size={16} /> Thực hành
                </button>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 text-sm font-bold">
              <div className="flex items-center gap-2 text-blue-400"><Zap size={16}/> x{combo}</div>
            </div>
          </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">{activeLesson.title}</h1>
            <div className="text-emerald-500 text-sm font-mono mb-8">{activeLesson.category}</div>

            {activeTab === 'theory' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {activeLesson.content.story && (
                  <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <h3 className="text-lg font-bold text-indigo-400 mb-2 flex items-center gap-2">
                      <BookOpen size={20} /> Câu chuyện thuật toán
                    </h3>
                    <p className="text-indigo-200 leading-relaxed italic">
                      "{activeLesson.content.story}"
                    </p>
                  </div>
                )}

                <Section title="Cách làm" content={activeLesson.content.concept} />
                <Section title="Ý tưởng" content={activeLesson.content.idea} />
                <Section title="Ví dụ minh họa" content={activeLesson.content.example} isCode />
                
                {activeLesson.category === 'SORT' && <SortVisualizer />}
                {activeLesson.category === 'GRAPH' && <GraphVisualizer />}
                {activeLesson.category === 'PREFIX SUM' && <PrefixSumVisualizer />}
                {activeLesson.category === 'FREQUENCY' && <FrequencyVisualizer />}
                {activeLesson.category === 'SEARCH' && <SearchVisualizer />}

                {activeLesson.content.examplePractice && (
                  <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-2xl p-6 mt-8">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <Terminal size={24} className="text-emerald-500" /> Thử thách ví dụ
                    </h3>
                    <p className="text-gray-300 mb-6">{activeLesson.content.examplePractice.description}</p>
                    <button
                      onClick={() => {
                        if (activeLesson.content.examplePractice) {
                          setActivePracticeId(activeLesson.content.examplePractice.id);
                          setActiveTab('practice');
                        }
                      }}
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center gap-2"
                    >
                      <Play size={18} /> Làm bài ví dụ ngay
                    </button>
                  </div>
                )}

                {activeLesson.content.steps ? (
                  <CodeWalker code={activeLesson.content.code} steps={activeLesson.content.steps} />
                ) : (
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      <Code2 size={20} className="text-emerald-500" /> Code C++ mẫu
                    </h3>
                    <div className="rounded-xl overflow-hidden border border-gray-800">
                      <Editor
                        height="300px"
                        defaultLanguage="cpp"
                        theme="vs-dark"
                        value={activeLesson.content.code}
                        options={{ readOnly: true, minimap: { enabled: false }, fontSize: 14 }}
                      />
                    </div>
                    {activeLesson.content.output && (
                      <div className="mt-4">
                        {!showRunOutput ? (
                          <button
                            onClick={() => {
                              setShowRunOutput(true);
                              confetti({
                                particleCount: 30,
                                spread: 40,
                                origin: { y: 0.8 }
                              });
                            }}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
                          >
                            <Play size={18} /> Chạy thử Code
                          </button>
                        ) : (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                            <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                              <Terminal size={16} /> Kết quả (Output)
                            </h4>
                            <pre className="text-gray-300 font-mono text-sm whitespace-pre-wrap">{activeLesson.content.output}</pre>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {!showExplanation ? (
                  <button 
                    onClick={() => setShowExplanation(true)}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20"
                  >
                    <Lightbulb size={18} /> Giải thích code
                  </button>
                ) : (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Section title="Giải thích code" content={activeLesson.content.explanation} />
                    
                    {activeLesson.content.simpleExplanation && (
                      <div className="mt-4">
                        {!showSimpleExplanation ? (
                          <button 
                            onClick={() => setShowSimpleExplanation(true)}
                            className="text-sm flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors border border-gray-700 hover:border-emerald-500/50 rounded-lg px-4 py-2"
                          >
                            <HelpCircle size={16} /> Tôi chưa hiểu lắm...
                          </button>
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }} 
                            className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-5"
                          >
                            <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                              <Lightbulb size={18} /> Giải thích đơn giản
                            </h4>
                            <p className="text-emerald-100/80 leading-relaxed">
                              {activeLesson.content.simpleExplanation}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    )}

                    <Section title="Khi nào sử dụng?" content={activeLesson.content.whenToUse} />
                    <Section title="Lỗi thường gặp" content={activeLesson.content.commonMistakes} className="text-red-400" />
                    
                    {activeLesson.content.quickTips && (
                      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-5 mb-8">
                        <h4 className="text-yellow-500 font-bold mb-2 flex items-center gap-2">
                          <Zap size={18} /> Mẹo nhớ nhanh (Memory Trick)
                        </h4>
                        <p className="text-yellow-200/80 leading-relaxed">
                          {activeLesson.content.quickTips}
                        </p>
                      </div>
                    )}

                    <button 
                      onClick={() => {
                        if (activeLesson.content.examplePractice) {
                          setActivePracticeId(activeLesson.content.examplePractice.id);
                        }
                        setActiveTab('practice');
                      }}
                      className="w-full mt-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/50 text-lg"
                    >
                      <Terminal size={24} /> Làm bài ví dụ ngay!
                    </button>
                  </motion.div>
                )}

                <div className="pt-8 flex justify-center">
                  <button
                    onClick={handleUnderstand}
                    disabled={completedLessons.includes(activeLesson.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-bold text-lg flex items-center gap-2 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {completedLessons.includes(activeLesson.id) ? (
                      <><CheckCircle2 /> Đã hoàn thành</>
                    ) : (
                      <><Zap /> Tôi đã hiểu (+10 EXP)</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <QuizSection lesson={activeLesson} />
            )}

            {activeTab === 'practice' && (
              <PracticeSection 
                lesson={activeLesson} 
                activePracticeId={activePracticeId} 
                setActivePracticeId={setActivePracticeId} 
                onBackToRoadmap={() => setView('roadmap')}
                bossHealth={bossHealth}
                setBossHealth={setBossHealth}
              />
            )}
          </div>
        </div>
      </div>

      {/* LEVEL UP MODAL */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-[#161b22] border border-emerald-500/30 p-8 rounded-2xl shadow-2xl shadow-emerald-500/20 max-w-sm w-full text-center"
            >
              <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy size={48} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black text-white mb-2">LEVEL UP!</h2>
              <p className="text-gray-400 mb-6">Bạn đã đạt Cấp độ {level}</p>
              
              {newPerk && (
                <div className="bg-gray-800 rounded-xl p-4 mb-8 border border-gray-700">
                  <div className="text-xs font-bold text-yellow-500 uppercase mb-2">Perk mới nhận được</div>
                  <div className="text-lg font-bold text-white flex items-center justify-center gap-2">
                    <Zap className="text-yellow-500" /> {newPerk}
                  </div>
                </div>
              )}

              <button
                onClick={closeLevelUpModal}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Tiếp tục chiến đấu
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDailyReward && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl border-4 border-white/20 shadow-[0_0_50px_rgba(99,102,241,0.5)] text-center max-w-sm w-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <Gift size={48} className="text-white animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2">Quà hàng ngày!</h2>
                <p className="text-indigo-100 mb-8">Chào mừng bạn đã trở lại! Đây là món quà nhỏ dành cho bạn hôm nay.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <div className="text-2xl font-black text-white">+50</div>
                    <div className="text-[10px] font-bold text-indigo-200 uppercase">EXP</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <div className="text-2xl font-black text-white">+1</div>
                    <div className="text-[10px] font-bold text-indigo-200 uppercase">Lượt quay</div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    claimDailyReward();
                    setShowDailyReward(false);
                    audioManager.playSfx('correct');
                    confetti({
                      particleCount: 150,
                      spread: 100,
                      origin: { y: 0.6 }
                    });
                  }}
                  className="w-full py-4 bg-white text-indigo-600 font-black rounded-2xl shadow-xl hover:bg-indigo-50 transition-colors transform active:scale-95"
                >
                  NHẬN QUÀ NGAY
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  </div>
);
}

function Section({ title, content, isCode, className }: { title: string, content: string, isCode?: boolean, className?: string }) {
  if (!content) return null;
  return (
    <div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      {isCode ? (
        <pre className="bg-gray-800 p-4 rounded-xl text-sm font-mono text-gray-300 overflow-x-auto border border-gray-700">
          {content}
        </pre>
      ) : (
        <div className={cn("text-gray-400 leading-relaxed whitespace-pre-wrap", className)}>
          {content}
        </div>
      )}
    </div>
  );
}

function QuizSection({ lesson }: { lesson: Lesson }) {
  const { addExp, markQuizCompleted, completedQuizzes, equippedPerks, combo } = useGameStore();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);

  if (!lesson.quizzes || lesson.quizzes.length === 0) {
    return <div className="text-center text-gray-500 py-12">Chưa có quiz cho bài học này.</div>;
  }

  // Find the first uncompleted quiz or the current one
  const uncompletedQuizzes = lesson.quizzes.filter(q => !completedQuizzes.includes(q.id));
  
  if (uncompletedQuizzes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-500">
          <CheckCircle2 size={40} className="text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Hoàn thành xuất sắc!</h2>
        <p className="text-gray-400 mb-8">Bạn đã trả lời đúng tất cả câu hỏi trắc nghiệm của bài học này.</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => {
              const app = document.querySelector('button[data-tab="theory"]') as HTMLButtonElement;
              if (app) app.click();
            }}
            className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-bold transition-colors"
          >
            <ArrowLeft size={18} /> Quay lại Lý thuyết
          </button>
          <button
            onClick={() => {
              const app = document.querySelector('button[data-tab="practice"]') as HTMLButtonElement;
              if (app) app.click();
            }}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-colors"
          >
            <Terminal size={18} /> Tiếp tục thực hành
          </button>
        </div>
      </div>
    );
  }

  const quiz = uncompletedQuizzes[0];
  const idx = lesson.quizzes.findIndex(q => q.id === quiz.id);

  const handleAnswer = (quizId: string, optionIndex: number) => {
    if (submitted[quizId]) return;
    setAnswers(prev => ({ ...prev, [quizId]: optionIndex }));
  };

  const handleSubmit = (quizId: string, correctIndex: number) => {
    if (submitted[quizId]) return;
    const isCorrect = answers[quizId] === correctIndex;
    setSubmitted(prev => ({ ...prev, [quizId]: true }));
    
    if (isCorrect) {
      audioManager.playSfx('correct');
      let expGain = 1;
      if (equippedPerks.includes("p1")) expGain *= 2; // Học Giả Thông Thái
      addExp(expGain);
      
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
      
      // Wait a bit before moving to next
      setTimeout(() => {
        markQuizCompleted(quizId, true);
        setSubmitted(prev => ({ ...prev, [quizId]: false }));
        setAnswers(prev => {
          const newAnswers = { ...prev };
          delete newAnswers[quizId];
          return newAnswers;
        });
      }, 1500);
    } else {
      if (equippedPerks.includes("p4")) { // Lá Chắn Kiên Cường
        addExp(10);
      }
      markQuizCompleted(quizId, false);
      // Let them try again after a short delay
      setTimeout(() => {
        setSubmitted(prev => ({ ...prev, [quizId]: false }));
      }, 1500);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <button
          onClick={() => {
            const app = document.querySelector('button[data-tab="theory"]') as HTMLButtonElement;
            if (app) app.click();
          }}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-bold"
        >
          <ArrowLeft size={16} /> Quay lại Lý thuyết
        </button>
      </div>

      {combo > 2 && (
        <div className="bg-blue-900/30 border border-blue-500/50 text-blue-400 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 animate-pulse">
          <Zap size={16} /> Đang có Combo x{combo}! Nhận thêm 50% EXP cho mỗi câu đúng!
        </div>
      )}
      
      <div className="text-sm text-gray-400 mb-4 font-bold">
        Tiến độ: {lesson.quizzes.length - uncompletedQuizzes.length} / {lesson.quizzes.length}
        <div className="h-2 bg-gray-800 rounded-full mt-2 overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all"
            style={{ width: `${((lesson.quizzes.length - uncompletedQuizzes.length) / lesson.quizzes.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-gray-800/50 border border-gray-700 rounded-xl p-6"
        >
          {quiz.type === 'drag-drop' && quiz.codeTemplate && quiz.dragOptions && quiz.correctAnswers ? (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded font-bold">Câu {idx + 1}</span>
                <span className="bg-indigo-500/20 text-indigo-400 text-xs px-2 py-1 rounded font-bold border border-indigo-500/30">Kéo thả Code</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-4">{quiz.question}</h3>
              <DragDropCode 
                codeTemplate={quiz.codeTemplate}
                options={quiz.dragOptions}
                correctAnswers={quiz.correctAnswers}
                onComplete={(correct) => {
                  setSubmitted(prev => ({ ...prev, [quiz.id]: true }));
                  setAnswers(prev => ({ ...prev, [quiz.id]: correct ? 1 : 0 })); // Hack to store correct state
                  if (correct) {
                    let expGain = 2; // More exp for drag drop
                    if (equippedPerks.includes("p1")) expGain *= 2;
                    addExp(expGain);
                    setTimeout(() => {
                      markQuizCompleted(quiz.id, true);
                      setSubmitted(prev => ({ ...prev, [quiz.id]: false }));
                    }, 1500);
                  } else {
                    if (equippedPerks.includes("p4")) {
                      addExp(10);
                    }
                    markQuizCompleted(quiz.id, false);
                    setTimeout(() => {
                      setSubmitted(prev => ({ ...prev, [quiz.id]: false }));
                    }, 1500);
                  }
                }}
              />
              {submitted[quiz.id] && (
                <div className={cn("mt-4 font-bold", answers[quiz.id] === 1 ? "text-emerald-400" : "text-red-400")}>
                  {answers[quiz.id] === 1 ? "Chính xác! Đang chuyển câu..." : "Sai rồi! Thử lại nhé."}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded font-bold">Câu {idx + 1}</span>
                {quiz.type === 'guess-output' && (
                  <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded font-bold border border-purple-500/30">Đoán Output</span>
                )}
              </div>
              
              <h3 className="text-lg font-medium text-white mb-4">{quiz.question}</h3>
              
              {quiz.codeSnippet && (
                <div className="mb-6 rounded-lg overflow-hidden border border-gray-700">
                  <Editor
                    height="120px"
                    defaultLanguage="cpp"
                    theme="vs-dark"
                    value={quiz.codeSnippet}
                    options={{ readOnly: true, minimap: { enabled: false }, fontSize: 14, lineNumbers: 'off' }}
                  />
                </div>
              )}
              <div className="space-y-3">
                {quiz.options.map((opt, optIdx) => {
                  let btnClass = "w-full text-left px-4 py-3 rounded-lg border transition-colors ";
                  if (!submitted[quiz.id]) {
                    btnClass += answers[quiz.id] === optIdx ? "border-emerald-500 bg-emerald-500/10 text-emerald-400" : "border-gray-700 hover:border-gray-500 text-gray-300";
                  } else {
                    if (optIdx === quiz.answerIndex) {
                      btnClass += "border-emerald-500 bg-emerald-500/20 text-emerald-400";
                    } else if (answers[quiz.id] === optIdx) {
                      btnClass += "border-red-500 bg-red-500/20 text-red-400";
                    } else {
                      btnClass += "border-gray-800 text-gray-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleAnswer(quiz.id, optIdx)}
                      disabled={submitted[quiz.id]}
                      className={btnClass}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {!submitted[quiz.id] && answers[quiz.id] !== undefined && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleSubmit(quiz.id, quiz.answerIndex)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-bold"
                  >
                    Kiểm tra
                  </button>
                </div>
              )}
              {submitted[quiz.id] && (
                <div className={cn("mt-4 font-bold", answers[quiz.id] === quiz.answerIndex ? "text-emerald-400" : "text-red-400")}>
                  {answers[quiz.id] === quiz.answerIndex ? "Chính xác! Đang chuyển câu..." : "Sai rồi! Thử lại nhé."}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function PracticeSection({ 
  lesson, 
  activePracticeId, 
  setActivePracticeId,
  onBackToRoadmap,
  bossHealth,
  setBossHealth
}: { 
  lesson: Lesson;
  activePracticeId: string | null;
  setActivePracticeId: (id: string | null) => void;
  onBackToRoadmap: () => void;
  bossHealth: number;
  setBossHealth: (val: number | ((prev: number) => number)) => void;
}) {
  const { addExp, markPracticeCompleted, markLessonCompleted, completedPractices, equippedPerks } = useGameStore();
  
  // Combine regular practices with example practice if it exists
  const allPractices = [...(lesson.practices || [])];
  if (lesson.content.examplePractice && !allPractices.find(p => p.id === lesson.content.examplePractice?.id)) {
    allPractices.unshift(lesson.content.examplePractice);
  }

  // Set initial practice if none selected
  useEffect(() => {
    if (!activePracticeId && allPractices.length > 0) {
      setActivePracticeId(allPractices[0].id);
    }
  }, [activePracticeId, allPractices, setActivePracticeId]);

  const activePractice = allPractices.find(p => p.id === activePracticeId);
  const [code, setCode] = useState<string>(activePractice?.template || "");
  const [output, setOutput] = useState<string>("");
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [passedTests, setPassedTests] = useState<number>(0);
  const [showHint, setShowHint] = useState(false);

  const formatCode = () => {
    // Very basic auto-formatter
    let formatted = code
      .replace(/;(?!\s)/g, '; ')
      .replace(/\{(?!\s)/g, ' { ')
      .replace(/\}(?!\s)/g, ' } ')
      .replace(/\s+/g, ' ')
      .replace(/;\s/g, ';\n  ')
      .replace(/\{\s/g, '{\n  ')
      .replace(/\}\s/g, '\n}\n')
      .trim();
    setCode(formatted);
  };

  useEffect(() => {
    if (activePractice) {
      setCode(activePractice.template);
      setStatus('idle');
      setOutput('');
      setPassedTests(0);
      if (activePractice.isBoss) {
        setBossHealth(100);
      }
    }
  }, [activePracticeId, activePractice]);

  if (!lesson.practices || lesson.practices.length === 0) {
    return <div className="text-center text-gray-500 py-12">Chưa có bài thực hành cho bài học này.</div>;
  }

  const handleRun = () => {
    if (!activePractice) return;
    setStatus('running');
    setOutput('Đang biên dịch...\n');
    
    // Simulate compilation and running
    setTimeout(() => {
      setOutput(prev => prev + 'Đang chạy chương trình...\n');
      
      setTimeout(() => {
        // Simple validation: check if code contains basic C++ elements
        const hasMain = code.includes('int main') || code.includes('void main');
        const hasCout = code.includes('cout') || code.includes('printf');
        const isTooShort = code.trim().length < 50;

        if (!hasMain || !hasCout || isTooShort) {
          setStatus('error');
          setOutput(prev => prev + '\n--------------------------------\n');
          setOutput(prev => prev + 'Lỗi: Chương trình không có output hoặc thiếu cấu trúc cơ bản.\n');
          setOutput(prev => prev + 'Gợi ý: Hãy đảm bảo bạn đã sử dụng cout để in kết quả.');
          return;
        }

        setStatus('success');
        audioManager.playSfx('correct');
        setOutput(prev => prev + '\n--------------------------------\n');
        
        if (activePractice.isBoss) {
          setBossHealth(prev => Math.max(0, prev - 25));
          setOutput(prev => prev + 'Đòn tấn công chí mạng! Boss mất 25% máu!\n');
          if (bossHealth <= 25) {
            setOutput(prev => prev + 'BOSS ĐÃ BỊ TIÊU DIỆT! 🎉\n');
          } else {
            setStatus('idle'); // Allow running again to finish boss
            return;
          }
        }

        setOutput(prev => prev + 'Chương trình kết thúc thành công.\n');
        setOutput(prev => prev + 'Tiến trình hoàn tất! 🎉');
        
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        
        if (!completedPractices.includes(activePractice.id)) {
          let expGain = activePractice.difficulty === 'Easy' ? 10 : activePractice.difficulty === 'Medium' ? 20 : 40;
          if (activePractice.id.startsWith('boss')) {
            expGain = 20;
            if (equippedPerks.includes("p9")) expGain += 50;
          }
          if (equippedPerks.includes("p2")) expGain *= 2;
          addExp(expGain);
          markPracticeCompleted(activePractice.id);

          // Progression logic: 4th or last practice unlocks next lesson
          const currentIndex = allPractices.findIndex(p => p.id === activePractice.id);
          if (currentIndex === 3 || currentIndex === allPractices.length - 1) {
            markLessonCompleted(lesson.id);
            setOutput(prev => prev + '\n\n🎉 CHÚC MỪNG! BẠN ĐÃ MỞ KHÓA BÀI HỌC TIẾP THEO!');
            
            // Exit practice view after a delay to show unlock animation
            setTimeout(() => {
              onBackToRoadmap();
            }, 3000);
          }
        }

        // Auto-advance to next practice after 2 seconds
        const currentIndex = allPractices.findIndex(p => p.id === activePractice.id);
        if (currentIndex < allPractices.length - 1 && currentIndex !== 3) {
          setTimeout(() => {
            setActivePracticeId(allPractices[currentIndex + 1].id);
          }, 2000);
        }
      }, 1000);
    }, 800);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[800px] border border-gray-800 rounded-xl overflow-hidden">
      {activePractice?.isBoss && (
        <div className="bg-red-950/40 p-4 border-b border-red-900/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-red-400 font-black text-sm uppercase tracking-widest flex items-center gap-2">
              <Zap size={16} className="fill-red-400" /> BOSS FIGHT: {activePractice.title}
            </span>
            <span className="text-red-400 font-mono font-bold">{bossHealth}%</span>
          </div>
          <div className="h-4 bg-gray-900 rounded-full overflow-hidden border border-red-900/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: `${bossHealth}%` }}
              className="h-full bg-gradient-to-r from-red-600 to-orange-500"
            />
          </div>
        </div>
      )}
      <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex justify-between items-center">
        <button
          onClick={onBackToRoadmap}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-xs font-bold"
        >
          <ArrowLeft size={14} /> Quay lại Lộ trình
        </button>
        <div className="flex gap-2">
          <button
            onClick={formatCode}
            className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
          >
            <Code2 size={14} /> Format
          </button>
          <button
            onClick={() => setShowHint(true)}
            className="px-3 py-1 bg-indigo-900/50 hover:bg-indigo-800 text-indigo-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
          >
            <Eye size={14} /> Gợi ý
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-indigo-900/20 border-b border-indigo-500/30 p-4 flex justify-between items-start"
          >
            <div className="flex gap-3">
              <div className="mt-1 text-indigo-400"><Zap size={16} /></div>
              <div>
                <h4 className="text-sm font-bold text-indigo-300">Gợi ý từ CodeWalker</h4>
                <p className="text-xs text-indigo-200/70 mt-1">
                  {activePractice?.difficulty === 'Easy' 
                    ? "Hãy thử sử dụng cout << để in kết quả ra màn hình. Đừng quên dấu chấm phẩy ở cuối câu lệnh nhé!" 
                    : activePractice?.difficulty === 'Medium'
                    ? "Bạn có thể cần sử dụng vòng lặp for hoặc while để xử lý mảng. Hãy chú ý điều kiện dừng của vòng lặp."
                    : "Đây là bài toán khó. Hãy thử chia nhỏ vấn đề và sử dụng các cấu trúc dữ liệu như Map hoặc Set nếu cần."}
                </p>
              </div>
            </div>
            <button onClick={() => setShowHint(false)} className="text-indigo-400 hover:text-white">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Practice Tabs */}
      <div className="flex bg-gray-900 border-b border-gray-800 overflow-x-auto">
        {allPractices.map(p => (
          <button
            key={p.id}
            onClick={() => {
              setActivePracticeId(p.id);
              setCode(p.template);
              setStatus('idle');
              setOutput('');
              setPassedTests(0);
            }}
            className={cn(
              "px-4 py-3 text-sm font-medium whitespace-nowrap border-r border-gray-800 flex items-center gap-2",
              activePracticeId === p.id ? "bg-[#161b22] text-emerald-400" : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"
            )}
          >
            {p.id.includes('ex') ? "Ví dụ" : p.title} 
            {completedPractices.includes(p.id) && <CheckCircle2 size={14} className="text-emerald-500" />}
            <span className={cn(
              "ml-2 text-xs px-1.5 py-0.5 rounded",
              p.difficulty === 'Easy' ? "bg-green-500/20 text-green-400" : 
              p.difficulty === 'Medium' ? "bg-yellow-500/20 text-yellow-400" : 
              "bg-red-500/20 text-red-400"
            )}>
              {p.difficulty}
            </span>
          </button>
        ))}
      </div>

      {activePractice && (
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          {/* Problem Description */}
          <div className="w-full lg:w-1/3 bg-[#161b22] border-r border-gray-800 p-6 overflow-y-auto">
            <h2 className="text-xl font-bold text-white mb-4">{activePractice.title}</h2>
            <div className="prose prose-invert prose-sm">
              <p className="text-gray-300">{activePractice.description}</p>
            </div>
            
            {/* Input/Output Examples */}
            <div className="mt-8 space-y-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Ví dụ</h3>
              {activePractice.testCases.map((tc, idx) => (
                <div key={idx} className="space-y-3 bg-black/30 p-4 rounded-lg border border-gray-800">
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Input</div>
                    <pre className="text-xs text-emerald-400 font-mono bg-black/50 p-2 rounded">{tc.input}</pre>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Output dự kiến</div>
                    <pre className="text-xs text-blue-400 font-mono bg-black/50 p-2 rounded">{tc.expectedOutput}</pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Editor & Terminal */}
          <div className="flex-1 flex flex-col bg-[#0d1117]">
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="cpp"
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  padding: { top: 16 }
                }}
              />
            </div>
            
            {/* Terminal / Output */}
            <div className="h-64 border-t border-gray-800 bg-[#161b22] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-900">
                <span className="text-sm font-bold text-gray-400">Terminal</span>
                <button
                  onClick={handleRun}
                  disabled={status === 'running'}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-4 py-1.5 rounded text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <Play size={14} /> RUN CODE
                </button>
              </div>
              <div className="flex-1 p-4 overflow-y-auto font-mono text-sm relative">
                {status === 'idle' && <span className="text-gray-500">Nhấn RUN CODE để chạy thử...</span>}
                {status === 'running' && <span className="text-yellow-400 animate-pulse">{output}</span>}
                {status === 'success' && <span className="text-emerald-400 whitespace-pre-wrap">{output}</span>}
                {status === 'error' && (
                  <div className="flex flex-col gap-4">
                    <span className="text-red-400 whitespace-pre-wrap">{output}</span>
                    {activePractice.solution && (
                      <button
                        onClick={() => {
                          setCode(activePractice.solution || "");
                          setStatus('idle');
                          setOutput('Đã tải lời giải mẫu. Bạn có thể nhấn RUN CODE để kiểm tra.');
                        }}
                        className="w-fit bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-xs font-bold transition-colors flex items-center gap-2"
                      >
                        <Eye size={14} /> XEM LỜI GIẢI MẪU
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
