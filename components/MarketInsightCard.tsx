
import React, { useState, useEffect } from 'react';
import { getMarketInsights } from '../geminiService';

interface Props {
  category: string;
}

const MarketInsightCard: React.FC<Props> = ({ category }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const res = await getMarketInsights(category);
      setInsight(res);
      setLoading(false);
    };
    load();
  }, [category]);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">💡</span>
          <h3 className="font-bold text-slate-800">نبض السوق - {category}</h3>
        </div>
        
        {loading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-3 bg-slate-100 rounded w-full"></div>
            <div className="h-3 bg-slate-100 rounded w-2/3"></div>
          </div>
        ) : (
          <p className="text-sm text-slate-600 leading-relaxed italic">
            "{insight}"
          </p>
        )}
      </div>
    </div>
  );
};

export default MarketInsightCard;
