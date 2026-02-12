
import React from 'react';
import { Smartphone, Code, Cpu, Layers, Terminal, Zap } from 'lucide-react';

const AndroidRoadmap: React.FC = () => {
  const steps = [
    {
      icon: <Terminal className="text-indigo-600" />,
      title: "1. Setup Smart Contracts",
      content: "Develop and test your ERC-20 and Swap contracts using Solidity. Use Remix or Hardhat with Worldland's RPC settings (Chain ID: 103).",
      tags: ["Solidity", "Remix", "Hardhat"]
    },
    {
      icon: <Cpu className="text-blue-600" />,
      title: "2. Backend & Node Infrastructure",
      content: "Connect to Worldland Mainnet or Testnet. Use an Infura-like provider or host your own Worldland node for API calls.",
      tags: ["RPC", "API", "Web3"]
    },
    {
      icon: <Layers className="text-green-600" />,
      title: "3. Choose Mobile Framework",
      content: "Decide between React Native, Flutter, or Native (Kotlin/Java). We recommend React Native for easier web3 integration via ethers.js.",
      tags: ["React Native", "Flutter", "Kotlin"]
    },
    {
      icon: <Code className="text-purple-600" />,
      title: "4. Wallet Integration",
      content: "Implement wallet connectivity. Use WalletConnect or local private key storage (ensure high security for production apps).",
      tags: ["WalletConnect", "Ethers.js"]
    },
    {
      icon: <Zap className="text-amber-600" />,
      title: "5. Swap & Mint Logic",
      content: "Write the logic to call your contract functions from Android. Handle gas estimations and transaction signing.",
      tags: ["ABI", "Transactions", "Gas"]
    },
    {
      icon: <Smartphone className="text-slate-600" />,
      title: "6. Build & Deploy",
      content: "Compile your APK/Bundle. Test thoroughly on various Android versions. Submit to Google Play Store.",
      tags: ["Android Studio", "Gradle", "Google Play"]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Android App Blueprint</h2>
          <p className="text-slate-400 max-w-xl">Follow this roadmap to build a professional-grade mobile application for the Worldland Network.</p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
          <Smartphone size={240} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  {step.content}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 bg-blue-600 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-200">
        <div>
          <h3 className="text-xl font-bold mb-1">Ready to start coding?</h3>
          <p className="text-blue-100 opacity-90">Download our React Native starter kit for Worldland Network.</p>
        </div>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shrink-0">
          Get Starter Kit
        </button>
      </div>
    </div>
  );
};

export default AndroidRoadmap;
