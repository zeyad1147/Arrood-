
import React from 'react';
import { Deal } from '../types';
import DealQualityBadge from './DealQualityBadge';

interface Props {
  deal: Deal;
  onClose: () => void;
  onSave: () => void;
  isSaved: boolean;
}

const DealModal: React.FC<Props> = ({ deal, onClose, onSave, isSaved }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur p-2 rounded-full shadow-md text-slate-600 hover:text-slate-900"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-64 md:h-auto">
            <img src={deal.imageUrl} alt={deal.title} className="w-full h-full object-cover" />
          </div>
          
          <div className="p-8 flex flex-col">
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-slate-900">{deal.title}</h2>
                <DealQualityBadge quality={deal.quality} score={deal.qualityScore} />
              </div>
              <p className="text-indigo-600 font-medium">{deal.merchantName}</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <span>🤖</span>
                تحليل عُروض الذكي
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {deal.description}
              </p>
            </div>

            <div className="mt-auto space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-slate-400 line-through text-sm">{deal.originalPrice} ر.س</span>
                  <div className="text-3xl font-black text-slate-900">
                    {deal.discountedPrice} <span className="text-sm font-normal">ر.س</span>
                  </div>
                </div>
                <div className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-lg">
                  توفير {deal.originalPrice - deal.discountedPrice} ر.س
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={onSave}
                  className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    isSaved ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700'
                  }`}
                >
                  <svg className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  {isSaved ? 'في قائمة الاهتمام' : 'إضافة للاهتمام'}
                </button>
                <button className="px-4 py-4 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 101.32-2.316m0 0a3 3 0 10-1.32 5.632" />
                  </svg>
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-400">
                هذا العرض ينتهي في {new Date(deal.expiresAt).toLocaleDateString('ar-SA')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealModal;
