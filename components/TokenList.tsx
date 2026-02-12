
import React from 'react';
import { Token } from '../types';
import { Twitter, Globe, Info, Clock, Box, Coins, ExternalLink } from 'lucide-react';

interface TokenListProps {
  tokens: Token[];
}

const TokenList: React.FC<TokenListProps> = ({ tokens }) => {
  if (tokens.length === 0) {
    return (
      <div className="glass rounded-3xl p-20 text-center">
        <Box size={60} className="text-zinc-800 mx-auto mb-6" />
        <h2 className="text-2xl font-black mb-2">데이터가 없습니다</h2>
        <p className="text-zinc-500 max-w-xs mx-auto">
          첫 번째 토큰을 발행하여 목록을 채워보세요.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black">My Tokens</h2>
          <p className="text-zinc-500 text-sm">내가 발행한 디지털 자산들</p>
        </div>
        <div className="bg-yellow-400 text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2">
          <Coins size={14} />
          Count: {tokens.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tokens.map((token) => (
          <div key={token.id} className="glass rounded-3xl overflow-hidden group hover:border-yellow-400/30 transition-all">
            <div className="p-6 flex items-start gap-5 border-b border-white/5 bg-gradient-to-br from-zinc-900 to-black">
              <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-yellow-400 text-xl font-black shrink-0 border border-white/10 shadow-xl overflow-hidden">
                {token.imageUrl ? (
                  <img src={token.imageUrl} alt={token.name} className="w-full h-full object-cover" />
                ) : (
                  token.symbol.slice(0, 2)
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-black text-white">{token.name}</h3>
                    <span className="text-[10px] font-black text-yellow-400 border border-yellow-400/30 px-2 py-0.5 rounded uppercase">{token.symbol}</span>
                  </div>
                  <div className="text-[10px] text-zinc-600 font-bold flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(token.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {token.description && (
                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                  {token.description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="text-[9px] text-zinc-600 font-black uppercase tracking-widest mb-1">Supply</div>
                  <div className="text-sm font-black text-white">{parseInt(token.totalSupply).toLocaleString()}</div>
                </div>
                <div className="p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="text-[9px] text-zinc-600 font-black uppercase tracking-widest mb-1">Address</div>
                  <div className="text-xs font-mono text-zinc-400 truncate">{token.id}</div>
                </div>
              </div>

              <div className="flex gap-3">
                {token.twitter && (
                  <a href={token.twitter} target="_blank" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-zinc-400 text-xs font-black hover:text-white hover:bg-white/10 transition-all">
                    <Twitter size={14} /> X
                  </a>
                )}
                {token.website && (
                  <a href={token.website} target="_blank" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-yellow-400 text-black text-xs font-black hover:bg-yellow-300 transition-all">
                    <Globe size={14} /> Site
                  </a>
                )}
                <button className="p-3 bg-zinc-900 text-zinc-500 rounded-xl hover:text-yellow-400">
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TokenList;
