
import React, { useState } from 'react';
import { Deal, DealQuality } from '../types';
import { analyzeDealQuality } from '../geminiService';
import DealQualityBadge from './DealQualityBadge';

interface Props {
  onClose: () => void;
  onSave: (deal: any) => void;
}

const MerchantOfferForm: React.FC<Props> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    originalPrice: '',
    discountedPrice: '',
    category: 'أزياء',
    description: ''
  });

  const [aiPreview, setAiPreview] = useState<{ quality: DealQuality, score: number, reason: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handlePreview = async () => {
    if (!formData.title || !formData.discountedPrice || !formData.originalPrice) return;
    setIsAnalyzing(true);
    const result = await analyzeDealQuality({
      title: formData.title,
      originalPrice: Number(formData.originalPrice),
      discountedPrice: Number(formData.discountedPrice),
      category: formData.category
    });
    setAiPreview(result);
    setIsAnalyzing(false);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.discountedPrice) return;
    onSave({ ...formData, aiPreview });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl animate-in slide-in-from-bottom-8 duration-300 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
          <h2 className="text-xl font-bold text-slate-900">إنشاء عرض جديد</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 space-y-6 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">عنوان العرض</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="مثال: خصم 50% على الأحذية الرياضية"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">السعر الأصلي</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="0.00"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">السعر بعد الخصم</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="0.00"
                  value={formData.discountedPrice}
                  onChange={(e) => setFormData({...formData, discountedPrice: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">الفئة</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {['أزياء', 'إلكترونيات', 'منزل وأثاث', 'جمال وعناية', 'مطاعم', 'رياضة'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={`p-6 rounded-2xl transition-all ${aiPreview ? 'bg-indigo-50 border border-indigo-100 shadow-inner' : 'bg-slate-50 border border-slate-100 border-dashed'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <span>🤖</span> تحليل الجودة الفوري
              </h3>
              <button 
                onClick={handlePreview}
                disabled={isAnalyzing || !formData.title || !formData.discountedPrice}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 disabled:opacity-50 underline decoration-dotted underline-offset-4"
              >
                {isAnalyzing ? 'جاري التحليل...' : 'توليد التحليل الذكي'}
              </button>
            </div>

            {aiPreview ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <DealQualityBadge quality={aiPreview.quality} score={aiPreview.score} />
                  <span className="text-[10px] text-slate-500 font-medium">تم التحليل عبر خوارزميات عُروض</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-white/50 p-3 rounded-xl border border-white">
                  {aiPreview.reason}
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-4">
                سيظهر تحليل Gemini هنا لمساعدتك على تحسين عرضك قبل نشره.
              </p>
            )}
          </div>
        </div>

        <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4 sticky bottom-0">
          <button 
            onClick={onClose}
            className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-all"
          >
            إلغاء
          </button>
          <button 
            onClick={handleSubmit}
            className="flex-[2] py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]"
          >
            اعتماد ونشر العرض
          </button>
        </div>
      </div>
    </div>
  );
};

export default MerchantOfferForm;
