
import React from 'react';
import { Deal } from '../types';
import DealQualityBadge from './DealQualityBadge';

interface Props {
  deal: Deal;
  isSaved?: boolean;
  onToggleSave: (dealId: string) => void;
  onClick: (deal: Deal) => void;
}

const DealCard: React.FC<Props> = ({ deal, isSaved, onToggleSave, onClick }) => {
  const savings = deal.originalPrice - deal.discountedPrice;
  const savingsPercent = Math.round((savings / deal.originalPrice) * 100);

  return (
    <div 
      onClick={() => onClick(deal)}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all group cursor-pointer active:scale-[0.98]"
    >
      <div className="relative h-48">
        <img src={deal.imageUrl} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 right-3">
          <DealQualityBadge quality={deal.quality} score={deal.qualityScore} />
        </div>
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
          {deal.category}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-slate-800 text-lg line-clamp-1">{deal.title}</h3>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(deal.id);
            }}
            className={`p-2 rounded-full transition-colors ${isSaved ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400 hover:text-indigo-500'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
            {deal.merchantVerified && (
              <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
            )}
            <span>{deal.merchantName}</span>
          </div>
          <div className="text-xs text-slate-400">
            {deal.interestCount} مهتم
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs text-slate-400 line-through leading-tight">
              {deal.originalPrice} ر.س
            </div>
            <div className="text-2xl font-bold text-indigo-600">
              {deal.discountedPrice} <span className="text-sm font-normal text-slate-500">ر.س</span>
            </div>
          </div>
          <div className="bg-red-50 text-red-600 px-3 py-1 rounded-lg text-sm font-bold">
            وفر %{savingsPercent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealCard;
