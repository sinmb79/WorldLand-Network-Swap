
import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  ArrowLeftRight, 
  Cpu, 
  Smartphone, 
  BookOpen, 
  Wallet,
  Globe,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  LayoutList
} from 'lucide-react';
import TokenCreator from './components/TokenCreator';
import SwapInterface from './components/SwapInterface';
import AIDevAssistant from './components/AIDevAssistant';
import AndroidRoadmap from './components/AndroidRoadmap';
import TokenList from './components/TokenList';
import { Token } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'creator' | 'swap' | 'ai' | 'roadmap' | 'tokens'>('creator');
  const [tokens, setTokens] = useState<Token[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('worldland_tokens');
    if (saved) {
      try {
        setTokens(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tokens", e);
      }
    }
  }, []);

  const handleTokenCreated = (token: Token) => {
    const updatedTokens = [token, ...tokens];
    setTokens(updatedTokens);
    localStorage.setItem('worldland_tokens', JSON.stringify(updatedTokens));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'creator': return <TokenCreator onTokenCreated={handleTokenCreated} />;
      case 'swap': return <SwapInterface />;
      case 'ai': return <AIDevAssistant />;
      case 'roadmap': return <AndroidRoadmap />;
      case 'tokens': return <TokenList tokens={tokens} />;
      default: return <TokenCreator onTokenCreated={handleTokenCreated} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-black font-black shadow-lg shadow-yellow-400/20">
              W
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">
                WorldLand Swap <span className="text-yellow-400 uppercase text-xs ml-1 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/30">Beta</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Network Portal</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-yellow-400/10 text-yellow-400 rounded-full text-[10px] font-bold border border-yellow-400/20 uppercase tracking-wider">
              <ShieldCheck size={12} />
              Chain ID: 103
            </div>
            <button className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-yellow-300 transition-all active:scale-95 shadow-lg shadow-yellow-400/10">
              <Wallet size={16} />
              Connect Wallet
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Navigation */}
          <nav className="lg:col-span-3 space-y-2">
            <NavItem 
              icon={<PlusCircle size={20} />} 
              label="Token Creator" 
              active={activeTab === 'creator'} 
              onClick={() => setActiveTab('creator')} 
            />
            <NavItem 
              icon={<LayoutList size={20} />} 
              label="My Tokens" 
              active={activeTab === 'tokens'} 
              onClick={() => setActiveTab('tokens')} 
            />
            <NavItem 
              icon={<ArrowLeftRight size={20} />} 
              label="Swap Assets" 
              active={activeTab === 'swap'} 
              onClick={() => setActiveTab('swap')} 
            />
            <NavItem 
              icon={<MessageSquare size={20} />} 
              label="AI Consultant" 
              active={activeTab === 'ai'} 
              onClick={() => setActiveTab('ai')} 
            />
            <NavItem 
              icon={<Smartphone size={20} />} 
              label="Android Roadmap" 
              active={activeTab === 'roadmap'} 
              onClick={() => setActiveTab('roadmap')} 
            />
            
            <div className="pt-6 mt-6 border-t border-white/10">
              <h3 className="text-[10px] font-bold text-zinc-600 uppercase px-4 mb-2 tracking-[0.2em]">Resources</h3>
              <a href="https://scan.worldland.foundation" target="_blank" className="flex items-center justify-between px-4 py-2 text-sm text-zinc-400 hover:text-yellow-400 transition-colors group">
                <span className="flex items-center gap-2"><Globe size={16} /> Explorer</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
              </a>
              <a href="#" className="flex items-center justify-between px-4 py-2 text-sm text-zinc-400 hover:text-yellow-400 transition-colors group">
                <span className="flex items-center gap-2"><BookOpen size={16} /> Docs</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
              </a>
            </div>
          </nav>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-600 text-sm">© 2024 WorldLand Swap Beta. Building on Worldland Network.</p>
        </div>
      </footer>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-yellow-400 text-black font-black shadow-lg shadow-yellow-400/10' 
        : 'text-zinc-400 hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);

export default App;
