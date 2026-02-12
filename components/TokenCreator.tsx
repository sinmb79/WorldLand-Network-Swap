
import React, { useState } from 'react';
import { Settings, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const TokenCreator: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    supply: '1000000',
    decimals: '18',
  });
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDeploying(true);
    // Simulate deployment process
    setTimeout(() => {
      setIsDeploying(false);
      setDeployed(true);
    }, 2500);
  };

  if (deployed) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Token Successfully Minted!</h2>
        <p className="text-slate-500 mb-6">
          Your token <span className="font-bold text-slate-700">{formData.name} ({formData.symbol})</span> is now live on Worldland Network.
        </p>
        <div className="bg-slate-50 p-4 rounded-xl text-left mb-6 font-mono text-sm break-all text-slate-600">
          Contract Address: 0x7wld...{Math.random().toString(16).slice(2, 10)}
        </div>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => setDeployed(false)}
            className="px-6 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
          >
            Create Another
          </button>
          <button className="px-6 py-2 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors">
            View on Explorer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Create Worldland Token</h2>
          <p className="text-slate-500">Deploy your own ERC-20 compatible token in seconds.</p>
        </div>
        <Settings className="text-slate-300" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Token Name</label>
            <input
              required
              placeholder="e.g. My Awesome Token"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Token Symbol</label>
            <input
              required
              placeholder="e.g. MAT"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.symbol}
              onChange={e => setFormData({...formData, symbol: e.target.value.toUpperCase()})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Total Supply</label>
            <input
              required
              type="number"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.supply}
              onChange={e => setFormData({...formData, supply: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Decimals</label>
            <input
              disabled
              className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed"
              value={formData.decimals}
            />
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3 text-sm text-blue-700">
          <AlertCircle size={20} className="shrink-0" />
          <p>This action will deploy a smart contract to the Worldland Network. Ensure you have sufficient WLD for gas fees.</p>
        </div>

        <button
          type="submit"
          disabled={isDeploying}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
        >
          {isDeploying ? (
            <>
              <Loader2 className="animate-spin" />
              Deploying to Worldland...
            </>
          ) : (
            'Generate Token'
          )}
        </button>
      </form>
    </div>
  );
};

export default TokenCreator;
