
import React, { useState } from 'react';
import { ArrowDown, Info, Settings2, RefreshCw } from 'lucide-react';

const SwapInterface: React.FC = () => {
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  const handleFromChange = (val: string) => {
    setFromAmount(val);
    if (val) {
      setToAmount((parseFloat(val) * 12.5).toFixed(2));
    } else {
      setToAmount('');
    }
  };

  return (
    <div className="max-w-md mx-auto glass rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-black">Swap</h2>
        <div className="flex gap-3 text-zinc-500">
          <RefreshCw size={18} className="cursor-pointer hover:text-yellow-400 transition-colors" />
          <Settings2 size={18} className="cursor-pointer hover:text-yellow-400 transition-colors" />
        </div>
      </div>

      <div className="space-y-1">
        <div className="p-5 bg-zinc-900/50 border border-white/5 rounded-2xl">
          <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-3 uppercase tracking-widest">
            <span>Pay</span>
            <span>Balance: 125.40</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0.0"
              className="bg-transparent text-3xl font-black w-full outline-none text-white placeholder:text-zinc-800"
              value={fromAmount}
              onChange={e => handleFromChange(e.target.value)}
            />
            <button className="flex items-center gap-2 bg-zinc-900 border border-white/10 px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:border-white/20">
              <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-[8px] text-black font-black">W</div>
              WLD
            </button>
          </div>
        </div>

        <div className="flex justify-center -my-3 relative z-10">
          <button className="bg-black p-3 rounded-xl border border-white/10 text-yellow-400 shadow-xl hover:scale-110 transition-transform">
            <ArrowDown size={20} strokeWidth={3} />
          </button>
        </div>

        <div className="p-5 bg-zinc-900/50 border border-white/5 rounded-2xl">
          <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-3 uppercase tracking-widest">
            <span>Receive</span>
            <span>Est.</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              readOnly
              placeholder="0.0"
              className="bg-transparent text-3xl font-black w-full outline-none text-zinc-500"
              value={toAmount}
            />
            <button className="flex items-center gap-2 bg-zinc-900 border border-white/10 px-4 py-2 rounded-xl text-sm font-bold shadow-lg text-yellow-400">
              Select Token
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-zinc-950/50 rounded-2xl border border-white/5 space-y-3">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-zinc-500">Price Impact</span>
          <span className="text-green-400">&lt; 0.01%</span>
        </div>
        <div className="flex justify-between text-xs font-medium">
          <span className="text-zinc-500">Network Fee</span>
          <span className="text-zinc-300">~0.0001 WLD</span>
        </div>
      </div>

      <button className="w-full mt-6 bg-yellow-400 text-black py-5 rounded-2xl font-black text-lg hover:bg-yellow-300 transition-all active:scale-[0.98] disabled:opacity-30 disabled:grayscale shadow-lg shadow-yellow-400/10" disabled={!fromAmount}>
        Enter Amount
      </button>

      <div className="mt-6 flex items-center gap-2 text-[9px] text-zinc-600 justify-center uppercase tracking-[0.3em] font-black">
        <Info size={12} />
        WorldLand DEX Protocol
      </div>
    </div>
  );
};

export default SwapInterface;
