import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore, PERKS } from '../store/gameStore';
import { Gift, X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Roulette({ onClose }: { onClose: () => void }) {
  const { spins, useSpin, addPerk, perks: ownedPerks } = useGameStore();
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  const availablePerks = PERKS.filter(p => !ownedPerks.includes(p.id));

  const handleSpin = () => {
    if (spins <= 0 || spinning || availablePerks.length === 0) return;
    
    setSpinning(true);
    useSpin();
    
    const randomIndex = Math.floor(Math.random() * availablePerks.length);
    const selectedPerk = availablePerks[randomIndex];
    
    // Calculate rotation to land on the selected perk
    // Each slice is 360 / availablePerks.length degrees
    const sliceAngle = 360 / availablePerks.length;
    const targetRotation = rotation + 360 * 5 + (360 - (randomIndex * sliceAngle)); // Spin 5 times + land on target
    
    setRotation(targetRotation);
    
    setTimeout(() => {
      setSpinning(false);
      setResult(selectedPerk.id);
      addPerk(selectedPerk.id);
      
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#FFA500', '#FF4500']
      });
    }, 5000); // 5 seconds spin duration
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full relative overflow-hidden"
      >
        <button 
          onClick={onClose}
          disabled={spinning}
          className="absolute top-4 right-4 text-gray-400 hover:text-white disabled:opacity-50"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            <Gift className="text-yellow-500" /> Vòng Quay May Mắn
          </h2>
          <p className="text-gray-400">Bạn đang có <span className="text-yellow-500 font-bold text-xl">{spins}</span> lượt quay</p>
        </div>

        {availablePerks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-300">Bạn đã sở hữu tất cả kỹ năng!</p>
          </div>
        ) : (
          <div className="relative w-64 h-64 mx-auto mb-8">
            {/* Pointer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-10 text-yellow-500">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L22 20H2L12 2Z" className="rotate-180 origin-center" />
              </svg>
            </div>
            
            {/* Wheel */}
            <motion.div 
              className="w-full h-full rounded-full border-4 border-gray-700 overflow-hidden relative"
              animate={{ rotate: rotation }}
              transition={{ duration: 5, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {availablePerks.map((perk, index) => {
                const angle = (360 / availablePerks.length) * index;
                const skewY = 90 - (360 / availablePerks.length);
                return (
                  <div 
                    key={perk.id}
                    className={`absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left ${perk.color} border border-black/20`}
                    style={{ 
                      transform: `rotate(${angle}deg) skewY(${skewY}deg)`,
                    }}
                  >
                    <div 
                      className="absolute bottom-4 left-4 text-xs font-bold text-white/90 truncate w-16"
                      style={{ transform: `skewY(${-skewY}deg) rotate(${(360 / availablePerks.length) / 2}deg)` }}
                    >
                      {perk.name.split(' ')[0]}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={handleSpin}
            disabled={spins <= 0 || spinning || availablePerks.length === 0}
            className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-bold rounded-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
          >
            <Sparkles size={20} />
            {spinning ? 'Đang quay...' : 'Quay Ngay!'}
          </button>
        </div>

        <AnimatePresence>
          {result && !spinning && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 bg-gray-900/95 flex items-center justify-center p-6 text-center z-20"
            >
              <div>
                <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-yellow-500">
                  <Gift size={40} className="text-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Chúc mừng!</h3>
                <p className="text-gray-300 mb-6">Bạn nhận được kỹ năng:</p>
                
                {(() => {
                  const p = PERKS.find(p => p.id === result);
                  return p ? (
                    <div className={`p-4 rounded-xl border border-gray-700 bg-gray-800 mb-8`}>
                      <div className="font-bold text-lg text-white mb-1">{p.name}</div>
                      <div className="text-sm text-gray-400">{p.description}</div>
                      <div className={`text-xs font-bold mt-2 inline-block px-2 py-1 rounded bg-gray-900 ${
                        p.rarity === 'Legendary' ? 'text-yellow-500' :
                        p.rarity === 'Epic' ? 'text-purple-400' :
                        p.rarity === 'Rare' ? 'text-blue-400' : 'text-gray-400'
                      }`}>
                        {p.rarity}
                      </div>
                    </div>
                  ) : null;
                })()}

                <button
                  onClick={() => setResult(null)}
                  className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-colors"
                >
                  Tiếp tục
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
