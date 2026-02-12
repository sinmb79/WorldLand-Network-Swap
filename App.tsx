
import React, { useState } from 'react';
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
  ShieldCheck
} from 'lucide-react';
import TokenCreator from './components/TokenCreator';
import SwapInterface from './components/SwapInterface';
import AIDevAssistant from './components/AIDevAssistant';
import AndroidRoadmap from './components/AndroidRoadmap';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'creator' | 'swap' | 'ai' | 'roadmap'>('creator');

  const renderContent = () => {
    switch (activeTab) {
      case 'creator': return <TokenCreator />;
      case 'swap': return <SwapInterface />;
      case 'ai': return <AIDevAssistant />;
      case 'roadmap': return <AndroidRoadmap />;
      default: return <TokenCreator />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
              WL
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
                Worldland Studio
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Network Developer Portal</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
              <ShieldCheck size={14} />
              Worldland Mainnet Connected
            </div>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-md">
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
            
            <div className="pt-6 mt-6 border-t border-slate-200">
              <h3 className="text-xs font-semibold text-slate-400 uppercase px-4 mb-2 tracking-wider">Quick Resources</h3>
              <a href="#" className="flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:text-blue-600 transition-colors group">
                <span className="flex items-center gap-2"><BookOpen size={16} /> Docs</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
              </a>
              <a href="#" className="flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:text-blue-600 transition-colors group">
                <span className="flex items-center gap-2"><Globe size={16} /> Explorer</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
              </a>
              <a href="#" className="flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:text-blue-600 transition-colors group">
                <span className="flex items-center gap-2"><Cpu size={16} /> RPC Setup</span>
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
      <footer className="mt-20 border-t border-slate-200 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">© 2024 Worldland Network Development Studio. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">Discord</a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">Twitter</a>
          </div>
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
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
        : 'text-slate-600 hover:bg-white hover:shadow-sm'
    }`}
  >
    {icon}
    <span className="font-semibold">{label}</span>
  </button>
);

export default App;
