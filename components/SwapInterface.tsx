
import React, { useState } from 'react';
import { ArrowDown, Info, Settings2 } from 'lucide-react';

const SwapInterface: React.FC = () => {
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  const handleFromChange = (val: string) => {
    setFromAmount(val);
    if (val) {
      setToAmount((parseFloat(val) * 12.5).toFixed(2)); // Mock exchange rate
    } else {
      setToAmount('');
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-3xl p-6 border border-slate-100 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Swap Assets</h2>
        <div className="flex gap-2 text-slate-400">
          <Settings2 size={20} className="cursor-pointer hover:text-slate-600" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-blue-500 transition-all">
          <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>From</span>
            <span>Balance: 125.40 WLD</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="0.0"
              className="bg-transparent text-2xl font-bold w-full outline-none"
              value={fromAmount}
              onChange={e => handleFromChange(e.target.value)}
            />
            <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">
              <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white">W</div>
              <span className="font-bold">WLD</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center -my-3 relative z-10">
          <button className="bg-white p-2 rounded-xl border border-slate-200 text-blue-600 shadow-md hover:scale-110 transition-transform">
            <ArrowDown size={20} />
          </button>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-blue-500 transition-all">
          <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>To (Estimated)</span>
            <span>Balance: 0.00</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              readOnly
              placeholder="0.0"
              className="bg-transparent text-2xl font-bold w-full outline-none text-slate-400"
              value={toAmount}
            />
            <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm cursor-pointer hover:bg-slate-50">
              <span className="font-bold">Select Token</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 border border-slate-100 rounded-2xl space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Exchange Rate</span>
          <span className="font-medium">1 WLD = 12.5 TKN</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Slippage Tolerance</span>
          <span className="font-medium text-blue-600">0.5%</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Network Fee</span>
          <span className="font-medium text-green-600">&lt; 0.001 WLD</span>
        </div>
      </div>

      <button className="w-full mt-6 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all disabled:opacity-50" disabled={!fromAmount}>
        Enter Amount
      </button>

      <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-400 justify-center uppercase tracking-widest font-bold">
        <Info size={12} />
        Powered by Worldland Swap Protocol
      </div>
    </div>
  );
};

export default SwapInterface;
