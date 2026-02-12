
import React from 'react';
import { Smartphone, Code, Cpu, Layers, Terminal, Zap, ExternalLink } from 'lucide-react';

const AndroidRoadmap: React.FC = () => {
  const steps = [
    {
      icon: <Terminal className="text-indigo-600" />,
      title: "1. 스마트 컨트랙트 환경 구축",
      content: "Solidity를 사용하여 토큰 및 스왑 컨트랙트를 작성합니다. Remix 또는 Hardhat에서 Worldland RPC(Chain ID: 103)를 설정하세요.",
      tags: ["Solidity", "ChainID: 103", "Hardhat"]
    },
    {
      icon: <Cpu className="text-blue-600" />,
      title: "2. RPC 노드 연결",
      content: "안드로이드 앱에서 https://rpc.worldland.foundation 주소를 통해 메인넷에 연결합니다. LPoS 합의 알고리즘에 따른 가스비를 고려하세요.",
      tags: ["RPC", "Mainnet", "Web3"]
    },
    {
      icon: <Layers className="text-green-600" />,
      title: "3. 모바일 프레임워크 선택",
      content: "React Native 또는 Flutter를 추천합니다. 특히 ethers.js 라이브러리는 월드랜드의 EVM 호환 네트워크와 완벽히 연동됩니다.",
      tags: ["React Native", "Flutter", "Ethers.js"]
    },
    {
      icon: <Code className="text-purple-600" />,
      title: "4. 지갑 연동 (Wallet)",
      content: "사용자 개인키 관리 또는 WalletConnect를 구현합니다. 월드랜드 주소 체계(0x...)는 이더리움과 동일합니다.",
      tags: ["WalletConnect", "BIP-39"]
    },
    {
      icon: <Zap className="text-amber-600" />,
      title: "5. 스왑 및 전송 로직",
      content: "WLD 코인과 사용자가 만든 토큰 간의 Swap 함수를 호출합니다. 트랜잭션 서명 및 전송 프로세스를 안드로이드 UI와 연결합니다.",
      tags: ["ABI", "Gas Estimation", "Signer"]
    },
    {
      icon: <Smartphone className="text-slate-600" />,
      title: "6. 빌드 및 스토어 등록",
      content: "APK/Bundle을 생성하여 구글 플레이 스토어에 등록합니다. 월드랜드의 빠른 블록 생성 속도를 앱 UX에 반영하세요.",
      tags: ["Android Studio", "Gradle", "Google Play"]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Worldland Android Blueprint</h2>
          <p className="text-slate-400 max-w-xl">월드랜드 네트워크에서 동작하는 실제 안드로이드 앱 개발을 위한 단계별 가이드입니다.</p>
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
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Network Reference</h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm opacity-90">
            <div className="flex justify-between"><span>Chain ID:</span> <span className="font-mono">103</span></div>
            <div className="flex justify-between"><span>Symbol:</span> <span className="font-mono">WLD</span></div>
            <div className="col-span-2 text-xs font-mono bg-blue-700/50 p-2 rounded mt-1 overflow-hidden text-ellipsis">
              https://rpc.worldland.foundation
            </div>
          </div>
        </div>
        <a 
          href="https://scan.worldland.foundation" 
          target="_blank"
          className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shrink-0 flex items-center gap-2 shadow-lg"
        >
          Open Explorer <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
};

export default AndroidRoadmap;
