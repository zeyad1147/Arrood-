
import React from 'react';
import { DealQuality } from '../types';

interface Props {
  quality: DealQuality;
  score: number;
}

const DealQualityBadge: React.FC<Props> = ({ quality, score }) => {
  const configs = {
    [DealQuality.WORTH_IT]: {
      label: 'يستحق',
      color: 'bg-green-100 text-green-700 border-green-200',
      icon: '🔥'
    },
    [DealQuality.AVERAGE]: {
      label: 'متوسط',
      color: 'bg-orange-100 text-orange-700 border-orange-200',
      icon: '⚖️'
    },
    [DealQuality.WEAK]: {
      label: 'ضعيف',
      color: 'bg-gray-100 text-gray-700 border-gray-200',
      icon: '👎'
    }
  };

  const config = configs[quality];

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${config.color}`}>
      <span>{config.icon}</span>
      <span>{config.label}</span>
      <span className="opacity-50 px-1">|</span>
      <span>%{score}</span>
    </div>
  );
};

export default DealQualityBadge;
