
import React, { useState } from 'react';
import { Settings, CheckCircle2, AlertCircle, Loader2, Code2, Copy, Image as ImageIcon, Twitter, Globe, AlignLeft } from 'lucide-react';
import { Token } from '../types';

interface TokenCreatorProps {
  onTokenCreated: (token: Token) => void;
}

const TokenCreator: React.FC<TokenCreatorProps> = ({ onTokenCreated }) => {
  const [formData, setFormData] = useState({
    name: '', symbol: '', supply: '1000000', decimals: '18',
    imageUrl: '', description: '', twitter: '', website: ''
  });
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const contractCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
contract ${formData.name.replace(/\s+/g, '') || 'WorldlandToken'} is ERC20 {
    constructor() ERC20("${formData.name || 'Token'}", "${formData.symbol || 'WLD'}") {
        _mint(msg.sender, ${formData.supply || '1000000'} * 10 ** decimals());
    }
}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDeploying(true);
    setTimeout(() => {
      const newToken: Token = {
        id: '0x' + Math.random().toString(16).slice(2, 10),
        name: formData.name, symbol: formData.symbol, totalSupply: formData.supply, decimals: parseInt(formData.decimals),
        imageUrl: formData.imageUrl, description: formData.description, twitter: formData.twitter, website: formData.website,
        createdAt: Date.now()
      };
      onTokenCreated(newToken);
      setIsDeploying(false);
      setDeployed(true);
    }, 2000);
  };

  if (deployed) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <div className="w-20 h-20 bg-yellow-400 text-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-yellow-400/20">
          <CheckCircle2 size={40} strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-black mb-2">발행 성공!</h2>
        <p className="text-zinc-400 mb-8">
          <span className="text-yellow-400 font-bold">{formData.name}</span> 토큰이 체인에 배포되었습니다.
        </p>
        <button 
          onClick={() => setDeployed(false)}
          className="bg-yellow-400 text-black px-10 py-3 rounded-2xl font-black hover:bg-yellow-300 transition-all active:scale-95"
        >
          돌아가기
        </button>
      </div>
    );
  }

  const InputField = ({ label, icon: Icon, ...props }: any) => (
    <div className="space-y-2">
      <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest ml-1">{label}</label>
      <div className="relative group">
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" size={18} />}
        <input 
          {...props}
          className={`w-full ${Icon ? 'pl-12' : 'px-4'} py-4 bg-zinc-900 border border-white/5 rounded-2xl focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/50 outline-none transition-all text-white placeholder:text-zinc-700 font-medium`}
        />
      </div>
    </div>
  );

  return (
    <div className="glass rounded-3xl p-8 lg:p-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-2xl font-black">WorldLand Token Creator</h2>
          <p className="text-zinc-500 text-sm mt-1">네트워크 상에 나만의 고유한 가치를 배포하세요.</p>
        </div>
        <button 
          type="button" 
          onClick={() => setShowCode(!showCode)}
          className={`p-3 rounded-xl transition-all ${showCode ? 'bg-yellow-400 text-black' : 'bg-white/5 text-zinc-400 hover:text-white'}`}
        >
          <Code2 size={24} />
        </button>
      </div>

      {showCode && (
        <div className="mb-10 bg-zinc-950 rounded-2xl p-6 border border-white/5 overflow-hidden font-mono text-xs">
          <div className="flex justify-between mb-4 border-b border-white/5 pb-2">
            <span className="text-yellow-400 font-bold uppercase tracking-widest">Solidity Source</span>
            <button type="button" className="text-zinc-500 hover:text-white"><Copy size={16} /></button>
          </div>
          <pre className="text-zinc-400 leading-relaxed overflow-x-auto">{contractCode}</pre>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-yellow-400">
            <Settings size={18} />
            <h3 className="text-xs font-black uppercase tracking-widest">Asset Parameters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Name" placeholder="e.g. Worldland Diamond" value={formData.name} onChange={(e:any) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Symbol" placeholder="e.g. WLDD" value={formData.symbol} onChange={(e:any) => setFormData({...formData, symbol: e.target.value.toUpperCase()})} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Total Supply" type="number" value={formData.supply} onChange={(e:any) => setFormData({...formData, supply: e.target.value})} required />
            <InputField label="Logo URL" icon={ImageIcon} placeholder="https://..." value={formData.imageUrl} onChange={(e:any) => setFormData({...formData, imageUrl: e.target.value})} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2 text-yellow-400">
            <AlignLeft size={18} />
            <h3 className="text-xs font-black uppercase tracking-widest">Social Meta</h3>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest ml-1">Description</label>
            <textarea
              className="w-full px-4 py-4 bg-zinc-900 border border-white/5 rounded-2xl focus:border-yellow-400/50 outline-none transition-all text-white placeholder:text-zinc-700 resize-none h-32"
              placeholder="토큰의 배경이나 목적을 설명해주세요."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="X (Twitter)" icon={Twitter} placeholder="https://x.com/..." value={formData.twitter} onChange={(e:any) => setFormData({...formData, twitter: e.target.value})} />
            <InputField label="Website" icon={Globe} placeholder="https://..." value={formData.website} onChange={(e:any) => setFormData({...formData, website: e.target.value})} />
          </div>
        </div>

        <button
          type="submit"
          disabled={isDeploying}
          className="w-full bg-yellow-400 text-black py-5 rounded-2xl font-black text-lg hover:bg-yellow-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-yellow-400/10 flex items-center justify-center gap-3"
        >
          {isDeploying ? (
            <><Loader2 className="animate-spin" /> Deploying...</>
          ) : (
            '토큰 발행하기'
          )}
        </button>
      </form>
    </div>
  );
};

export default TokenCreator;
