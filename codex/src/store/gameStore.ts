import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ALL_LESSONS } from '../data/lessons';

export interface Perk {
  id: string;
  name: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  color: string;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  rewardExp: number;
  rewardSpins: number;
  isCompleted: boolean;
  isClaimed: boolean;
  type: 'practice' | 'quiz' | 'lesson';
}

export const PERKS: Perk[] = [
  { id: 'p1', name: 'Học Giả Thông Thái', description: 'x2 EXP khi làm đúng Quiz', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p2', name: 'Bàn Tay Vàng', description: 'x2 EXP khi hoàn thành Practice', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p3', name: 'Kẻ Săn Tiền Thưởng', description: '+5 EXP bonus mỗi bài học', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p4', name: 'Lá Chắn Kiên Cường', description: '+10 EXP ngay cả khi trả lời sai Quiz', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p5', name: 'Thần Đồng Combo', description: 'Tăng 50% EXP khi đạt Combo > 2', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p6', name: 'Người Mở Đường', description: '+20 EXP khi hoàn thành toàn bộ bài học', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p7', name: 'May Mắn Bất Ngờ', description: 'Có 20% cơ hội nhận thêm 10-30 EXP ngẫu nhiên', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p8', name: 'Thiên Tài Bẩm Sinh', description: 'Giảm 10% lượng EXP cần để lên cấp', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p9', name: 'Kẻ Hủy Diệt Boss', description: '+50 EXP khi đánh bại Boss', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p10', name: 'Tốc Độ Ánh Sáng', description: '+10 EXP khi hoàn thành bài học', rarity: 'Common', color: 'bg-gray-500' }
];

const getRank = (level: number) => {
  if (level < 10) return 'Bronze';
  if (level < 25) return 'Silver';
  if (level < 50) return 'Gold';
  if (level < 80) return 'Platinum';
  return 'Diamond';
};

interface GameState {
  userName: string;
  level: number;
  exp: number;
  maxExp: number;
  perks: string[];
  equippedPerks: string[];
  streak: number;
  combo: number;
  lastActiveDate: string | null;
  rank: string;
  completedLessons: string[];
  completedQuizzes: string[];
  completedPractices: string[];
  showLevelUp: boolean;
  newPerk: string | null;
  spins: number;
  lastUnlockedLessonId: string | null;
  
  // Avatars
  avatars: { url: string; name: string; price: number }[];
  selectedAvatar: string;
  unlockedAvatars: string[];
  
  // Achievements
  achievements: Achievement[];
  
  // Audio settings
  isMuted: boolean;
  musicVolume: number;
  sfxVolume: number;
  
  // Daily Quests
  dailyQuests: DailyQuest[];
  lastQuestResetDate: string | null;
  lastDailyRewardDate: string | null;
  
  setUserName: (name: string) => void;
  addExp: (amount: number) => void;
  addPerk: (perkId: string) => void;
  toggleEquipPerk: (perkId: string) => void;
  useSpin: () => void;
  markLessonCompleted: (id: string) => void;
  markQuizCompleted: (id: string, isCorrect: boolean) => void;
  markPracticeCompleted: (id: string) => void;
  closeLevelUpModal: () => void;
  clearLastUnlocked: () => void;
  checkStreak: () => void;
  isLessonFullyCompleted: (lessonId: string) => boolean;
  
  // Audio actions
  toggleMute: () => void;
  setMusicVolume: (volume: number) => void;
  setSfxVolume: (volume: number) => void;
  
  // Quest actions
  updateQuestProgress: (type: DailyQuest['type'], amount: number) => void;
  claimQuestReward: (questId: string) => void;
  resetDailyQuests: () => void;
  
  // Achievement actions
  claimAchievementReward: (achievementId: string) => void;
  
  // Avatar actions
  selectAvatar: (avatarUrl: string) => void;
  unlockAvatar: (avatarUrl: string) => void;
  setCustomAvatar: (url: string) => void;
  
  claimDailyReward: () => void;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  isCompleted: boolean;
  isClaimed: boolean;
  rewardExp: number;
  rewardSpins: number;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      userName: '',
      level: 1,
      exp: 0,
      maxExp: 100,
      perks: [],
      equippedPerks: [],
      streak: 0,
      combo: 0,
      lastActiveDate: null,
      rank: 'Bronze',
      completedLessons: [],
      completedQuizzes: [],
      completedPractices: [],
      showLevelUp: false,
      newPerk: null,
      spins: 0,
      lastUnlockedLessonId: null,
      
      avatars: [
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix", name: "Felix", price: 0 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka", name: "Aneka", price: 100 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Buddy", name: "Buddy", price: 200 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Caleb", name: "Caleb", price: 300 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dusty", name: "Dusty", price: 400 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eden", name: "Eden", price: 500 },
      ],
      selectedAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
      unlockedAvatars: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"],
      
      achievements: [
        { id: 'a1', title: 'Người Khởi Đầu', description: 'Hoàn thành bài học đầu tiên', target: 1, current: 0, isCompleted: false, isClaimed: false, rewardExp: 50, rewardSpins: 1 },
        { id: 'a2', title: 'Học Giả Chăm Chỉ', description: 'Hoàn thành 5 bài học', target: 5, current: 0, isCompleted: false, isClaimed: false, rewardExp: 150, rewardSpins: 2 },
        { id: 'a3', title: 'Bậc Thầy Quiz', description: 'Trả lời đúng 10 câu Quiz', target: 10, current: 0, isCompleted: false, isClaimed: false, rewardExp: 100, rewardSpins: 1 },
        { id: 'a4', title: 'Kỹ Sư Thực Hành', description: 'Hoàn thành 5 bài thực hành', target: 5, current: 0, isCompleted: false, isClaimed: false, rewardExp: 200, rewardSpins: 3 },
        { id: 'a5', title: 'Ngọn Lửa Đam Mê', description: 'Đạt chuỗi 3 ngày học liên tiếp', target: 3, current: 0, isCompleted: false, isClaimed: false, rewardExp: 500, rewardSpins: 5 },
      ],
      
      isMuted: false,
      musicVolume: 0.5,
      sfxVolume: 0.7,
      
      dailyQuests: [],
      lastQuestResetDate: null,
      lastDailyRewardDate: null,

      setUserName: (name: string) => set({ userName: name }),

      addPerk: (perkId: string) => set((state) => {
        if (!state.perks.includes(perkId)) {
          return { perks: [...state.perks, perkId] };
        }
        return state;
      }),

      toggleEquipPerk: (perkId: string) => set((state) => {
        if (!state.perks.includes(perkId)) return state;
        
        const isEquipped = state.equippedPerks.includes(perkId);
        if (isEquipped) {
          return { equippedPerks: state.equippedPerks.filter(id => id !== perkId) };
        } else {
          // Limit to 3 equipped perks
          if (state.equippedPerks.length >= 3) {
            // Remove first one and add new one
            return { equippedPerks: [...state.equippedPerks.slice(1), perkId] };
          }
          return { equippedPerks: [...state.equippedPerks, perkId] };
        }
      }),

      useSpin: () => set((state) => {
        if (state.spins > 0) {
          return { spins: state.spins - 1 };
        }
        return state;
      }),

      addExp: (amount: number) => {
        set((state) => {
          let newExp = state.exp + amount;
          let newLevel = state.level;
          let newMaxExp = state.maxExp;
          let newPerks = [...state.perks];
          let showLevelUp = false;
          let newPerk = null;

          // Check for perks that modify EXP
          if (state.equippedPerks.includes("p7") && Math.random() > 0.8) { // May Mắn Bất Ngờ
            newExp += Math.floor(Math.random() * 20) + 10;
          }

          // Combo bonus
          if (state.combo > 2) {
            let comboBonus = 0.5;
            if (state.equippedPerks.includes("p5")) comboBonus = 1.0; // Thần Đồng Combo
            newExp += Math.floor(amount * comboBonus);
          }

          while (newExp >= newMaxExp && newLevel < 100) {
            newExp -= newMaxExp;
            newLevel++;
            
            let expMultiplier = 1.2;
            if (state.equippedPerks.includes("p8")) expMultiplier = 1.1; // Thiên Tài Bẩm Sinh
            newMaxExp = Math.floor(newMaxExp * expMultiplier);
            
            showLevelUp = true;
          }

          return {
            exp: newExp,
            level: newLevel,
            maxExp: newMaxExp,
            perks: newPerks,
            rank: getRank(newLevel),
            showLevelUp: showLevelUp || state.showLevelUp,
            spins: showLevelUp ? state.spins + 1 : state.spins // Give 1 spin on level up
          };
        });
      },

      markLessonCompleted: (id: string) => {
        set((state) => {
          if (!state.completedLessons.includes(id)) {
            let bonus = 10;
            if (state.equippedPerks.includes("p6")) bonus += 20; // Người Mở Đường
            if (state.equippedPerks.includes("p3")) bonus += 5; // Kẻ Săn Tiền Thưởng
            if (state.equippedPerks.includes("p10")) bonus += 10; // Tốc Độ Ánh Sáng
            
            setTimeout(() => get().addExp(bonus), 0);
            
            // Update quest progress
            get().updateQuestProgress('lesson', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a1' || a.id === 'a2') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
            
            // Find next lesson to mark as last unlocked
            const currentIndex = ALL_LESSONS.findIndex(l => l.id === id);
            const nextLesson = ALL_LESSONS[currentIndex + 1];

            return { 
              completedLessons: [...state.completedLessons, id],
              lastUnlockedLessonId: nextLesson ? nextLesson.id : null
            };
          }
          return state;
        });
      },

      markQuizCompleted: (id: string, isCorrect: boolean) => {
        set((state) => {
          if (isCorrect) {
            get().updateQuestProgress('quiz', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a3') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
          }
          if (!state.completedQuizzes.includes(id)) {
            return { 
              completedQuizzes: [...state.completedQuizzes, id],
              combo: isCorrect ? state.combo + 1 : 0
            };
          }
          return { combo: isCorrect ? state.combo + 1 : 0 };
        });
      },

      markPracticeCompleted: (id: string) => {
        set((state) => {
          if (!state.completedPractices.includes(id)) {
            get().updateQuestProgress('practice', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a4') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
            
            return { completedPractices: [...state.completedPractices, id] };
          }
          return state;
        });
      },

      checkStreak: () => {
        set((state) => {
          const today = new Date().toDateString();
          
          // Reset daily quests if it's a new day
          if (state.lastQuestResetDate !== today) {
            setTimeout(() => get().resetDailyQuests(), 0);
          }

          if (state.lastActiveDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            let newStreak = state.streak;
            if (state.lastActiveDate === yesterday.toDateString()) {
              newStreak += 1;
            } else if (state.lastActiveDate !== null) {
              newStreak = 0; // Reset streak if missed a day
            } else {
              newStreak = 1; // First day
            }

            // Update streak achievement
            const updatedAchievements = state.achievements.map(a => {
              if (a.id === 'a5') {
                const newCurrent = Math.min(a.target, newStreak);
                return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
              }
              return a;
            });

            return { lastActiveDate: today, streak: newStreak, achievements: updatedAchievements };
          }
          return state;
        });
      },
      closeLevelUpModal: () => set({ showLevelUp: false, newPerk: null }),
      clearLastUnlocked: () => set({ lastUnlockedLessonId: null }),
      
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setMusicVolume: (volume: number) => set({ musicVolume: volume }),
      setSfxVolume: (volume: number) => set({ sfxVolume: volume }),

      updateQuestProgress: (type: DailyQuest['type'], amount: number) => {
        set((state) => {
          const newQuests = state.dailyQuests.map(q => {
            if (q.type === type && !q.isCompleted) {
              const newCurrent = Math.min(q.target, q.current + amount);
              return { ...q, current: newCurrent, isCompleted: newCurrent >= q.target };
            }
            return q;
          });
          return { dailyQuests: newQuests };
        });
      },

      claimQuestReward: (questId: string) => {
        const state = get();
        const quest = state.dailyQuests.find(q => q.id === questId);
        if (quest && quest.isCompleted && !quest.isClaimed) {
          state.addExp(quest.rewardExp);
          set((state) => ({
            spins: state.spins + quest.rewardSpins,
            dailyQuests: state.dailyQuests.map(q => q.id === questId ? { ...q, isClaimed: true } : q)
          }));
        }
      },

      resetDailyQuests: () => {
        const quests: DailyQuest[] = [
          {
            id: 'q1',
            title: 'Thực hành chăm chỉ',
            description: 'Hoàn thành 3 bài thực hành Easy',
            target: 3,
            current: 0,
            rewardExp: 30,
            rewardSpins: 1,
            isCompleted: false,
            isClaimed: false,
            type: 'practice'
          },
          {
            id: 'q2',
            title: 'Bậc thầy Quiz',
            description: 'Trả lời đúng 5 câu hỏi Quiz',
            target: 5,
            current: 0,
            rewardExp: 20,
            rewardSpins: 0,
            isCompleted: false,
            isClaimed: false,
            type: 'quiz'
          },
          {
            id: 'q3',
            title: 'Người mở đường',
            description: 'Hoàn thành 1 bài học mới',
            target: 1,
            current: 0,
            rewardExp: 50,
            rewardSpins: 1,
            isCompleted: false,
            isClaimed: false,
            type: 'lesson'
          }
        ];
        set({ dailyQuests: quests, lastQuestResetDate: new Date().toDateString() });
      },

      claimAchievementReward: (achievementId: string) => {
        const state = get();
        const achievement = state.achievements.find(a => a.id === achievementId);
        if (achievement && achievement.isCompleted && !achievement.isClaimed) {
          state.addExp(achievement.rewardExp);
          set((state) => ({
            spins: state.spins + achievement.rewardSpins,
            achievements: state.achievements.map(a => a.id === achievementId ? { ...a, isClaimed: true } : a)
          }));
        }
      },

      selectAvatar: (avatarUrl: string) => set({ selectedAvatar: avatarUrl }),
      unlockAvatar: (avatarUrl: string) => set((state) => ({
        unlockedAvatars: state.unlockedAvatars.includes(avatarUrl) 
          ? state.unlockedAvatars 
          : [...state.unlockedAvatars, avatarUrl]
      })),
      setCustomAvatar: (url: string) => set((state) => ({
        selectedAvatar: url,
        unlockedAvatars: state.unlockedAvatars.includes(url)
          ? state.unlockedAvatars
          : [...state.unlockedAvatars, url]
      })),

      claimDailyReward: () => set((state) => {
        const today = new Date().toDateString();
        if (state.lastDailyRewardDate !== today) {
          setTimeout(() => get().addExp(50), 0);
          return { 
            lastDailyRewardDate: today,
            spins: state.spins + 1
          };
        }
        return state;
      }),

      isLessonFullyCompleted: (lessonId: string) => {
        const state = get();
        if (!state.completedLessons.includes(lessonId)) return false;
        
        const lesson = ALL_LESSONS.find(l => l.id === lessonId);
        if (!lesson) return false;

        // Check if all quizzes are completed
        if (lesson.quizzes) {
          const allQuizzesCompleted = lesson.quizzes.every(q => state.completedQuizzes.includes(q.id));
          if (!allQuizzesCompleted) return false;
        }

        // Check if all practices (including boss) are completed
        if (lesson.practices) {
          const allPracticesCompleted = lesson.practices.every(p => state.completedPractices.includes(p.id));
          if (!allPracticesCompleted) return false;
        }

        return true;
      }
    }),
    {
      name: 'cpp-game-storage',
    }
  )
);
