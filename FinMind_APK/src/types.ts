export type EmotionState = 'Panic' | 'FOMO' | 'Calm' | 'Anxious';

export interface DecisionHistory {
  id: string;
  date: string;
  emotion: EmotionState;
  action: string;
  outcome: 'Loss' | 'Gain' | 'Neutral';
  value: number;
  counterfactualValue: number;
  bias: string;
}

export interface PortfolioData {
  totalValue: number;
  dailyChange: number;
  dailyChangePercent: number;
  emotionalRiskScore: number;
  currentEmotion: EmotionState;
}

export const MOCK_HISTORY: DecisionHistory[] = [
  {
    id: '1',
    date: '2024-03-15',
    emotion: 'Panic',
    action: 'Sold All (Tech)',
    outcome: 'Loss',
    value: -18000,
    counterfactualValue: 42000,
    bias: 'Loss Aversion',
  },
  {
    id: '2',
    date: '2024-02-10',
    emotion: 'FOMO',
    action: 'Bought Peak (Crypto)',
    outcome: 'Loss',
    value: -12500,
    counterfactualValue: 5000,
    bias: 'Herd Mentality',
  },
  {
    id: '3',
    date: '2024-01-05',
    emotion: 'Calm',
    action: 'Rebalanced Portfolio',
    outcome: 'Gain',
    value: 8000,
    counterfactualValue: 2000,
    bias: 'None',
  },
];

export const INITIAL_PORTFOLIO: PortfolioData = {
  totalValue: 1245000,
  dailyChange: -62250,
  dailyChangePercent: -5.0,
  emotionalRiskScore: 78,
  currentEmotion: 'Panic',
};
