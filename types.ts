
export interface Token {
  id: string;
  name: string;
  symbol: string;
  totalSupply: string;
  decimals: number;
  imageUrl?: string;
  description?: string;
  twitter?: string;
  website?: string;
  createdAt: number;
}

export interface SwapState {
  fromToken: string;
  toToken: string;
  amount: string;
}

export interface RoadmapStep {
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
}
