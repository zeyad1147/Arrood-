
import React, { useState, useEffect } from 'react';
import { Deal, MerchantStats, Suggestion } from '../types';
import { getMerchantSuggestions } from '../geminiService';
import MerchantOfferForm from './MerchantOfferForm';
import MarketInsightCard from './MarketInsightCard';

interface Props {
  deals: Deal[];
  onAddDeal: (deal: Deal) => void;
}

const MerchantDashboard: React.FC<Props> = ({ deals, onAddDeal }) => {
  const merchantDeals = deals.filter(d => d.merchantName === 'متجر الخطوات');
  const [activeDeal, setActiveDeal] = useState<Deal | null>(merchantDeals[0] || null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const stats: MerchantStats = {
    totalViews: 2450,
    totalClicks: 840,
    totalInterest: 142,
    dealsCount: merchantDeals.length
  };

  useEffect(() => {
    if (activeDeal) loadSuggestions();
  }, [activeDeal]);

  const loadSuggestions = async () => {
    setIsLoading(true);
    const results = await getMerchantSuggestions(activeDeal!);
    setSuggestions(results);
    setIsLoading(false);
  };

  const handleSaveOffer = (formData: any) => {
    const newDeal: Deal = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      merchantName: 'متجر الخطوات',
      merchantVerified: true,
      originalPrice: Number(formData.originalPrice),
      discountedPrice: Number(formData.discountedPrice),
      category: formData.category,
      quality: formData.aiPreview?.quality || 'AVERAGE',
      qualityScore: formData.aiPreview?.score || 50,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      imageUrl: `https://picsum.photos/seed/${Math.random()}/400/300`,
      interestCount: 0,
      description: formData.aiPreview?.reason || formData.description
    };
    onAddDeal(newDeal);
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {isFormOpen && (
        <MerchantOfferForm onClose={() => setIsFormOpen(false)} onSave={handleSaveOffer} />
      )}

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">مرحباً بك، متجر الخطوات</h2>
          <p className="text-slate-500 italic">إليك أداء عروضك اليوم وتحليلات الذكاء الاصطناعي الذكية.</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
        >
          <span>+</span>
          <span>إضافة عرض جديد</span>
        </button>
      </header>

      {/* Market Insight Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
           <MarketInsightCard category="أزياء" />
        </div>
        <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between overflow-hidden relative">
           <div className="relative z-10">
             <div className="text-xs text-indigo-100 mb-1">نقاط التميز</div>
             <div className="text-2xl font-black">94/100</div>
           </div>
           <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl relative z-10">🏆</div>
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent"></div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-center shadow-sm">
           <div className="text-xs text-slate-400 mb-1">ترتيبك بين المنافسين</div>
           <div className="text-xl font-bold text-slate-800">الأعلى تقييماً في المنطقة</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي المشاهدات', value: stats.totalViews, icon: '👁️', color: 'bg-blue-50 text-blue-600' },
          { label: 'النقرات المباشرة', value: stats.totalClicks, icon: '🖱️', color: 'bg-purple-50 text-purple-600' },
          { label: 'قوائم الاهتمام', value: stats.totalInterest, icon: '⭐', color: 'bg-amber-50 text-amber-600' },
          { label: 'العروض النشطة', value: stats.dealsCount, icon: '📦', color: 'bg-green-50 text-green-600' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-xl mb-3`}>
              {item.icon}
            </div>
            <div className="text-sm text-slate-500 mb-1">{item.label}</div>
            <div className="text-2xl font-black text-slate-800">{item.value.toLocaleString('ar')}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">إدارة العروض الحالية</h3>
            {merchantDeals.length > 0 ? (
              <div className="space-y-4">
                {merchantDeals.map((deal) => (
                  <div 
                    key={deal.id}
                    onClick={() => setActiveDeal(deal)}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${activeDeal?.id === deal.id ? 'border-indigo-500 bg-indigo-50/30' : 'border-slate-100 hover:border-slate-200'}`}
                  >
                    <img src={deal.imageUrl} className="w-16 h-16 rounded-lg object-cover shadow-sm" />
                    <div className="flex-1">
                      <div className="font-bold text-slate-800">{deal.title}</div>
                      <div className="text-xs text-slate-500">{deal.interestCount} مستخدم مهتم</div>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <div className="text-sm font-bold text-indigo-600">{deal.discountedPrice} ر.س</div>
                      <div className="text-[10px] text-slate-400 line-through">{deal.originalPrice} ر.س</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 italic">لا توجد عروض نشطة حالياً.</div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
             <h3 className="text-lg font-bold text-slate-800 mb-6">تحليل التفاعل (الـ 7 أيام الماضية)</h3>
             <div className="flex items-end gap-2 h-40">
                {[40, 65, 30, 85, 55, 90, 75].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full bg-indigo-100 hover:bg-indigo-600 transition-all rounded-t-lg relative group" 
                      style={{ height: `${h}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h * 12} مشاهدة
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">اليوم {i+1}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="flex items-center gap-2 mb-4 relative z-10">
              <div className="bg-indigo-500/30 p-2 rounded-lg text-xl">✨</div>
              <h3 className="text-lg font-bold">توصيات مخصصة</h3>
            </div>
            
            {activeDeal ? (
              isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3 relative z-10">
                  <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent animate-spin rounded-full"></div>
                  <div className="text-sm text-indigo-200">جاري تحليل البيانات...</div>
                </div>
              ) : (
                <div className="space-y-4 relative z-10">
                  {suggestions.map((s, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
                      <div className="text-xs font-bold text-indigo-300 mb-1 uppercase tracking-wider">{s.field}</div>
                      <p className="text-sm leading-relaxed mb-3 text-indigo-50">{s.reason}</p>
                      <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/5">
                        <div className="text-xs text-slate-400 line-through italic">{s.currentValue}</div>
                        <div className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded">
                          المقترح: {s.suggestedValue}
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full mt-4 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95">
                    تطبيق جميع التحسينات
                  </button>
                </div>
              )
            ) : (
              <p className="text-sm text-indigo-200 relative z-10 text-center py-10 italic">اختر عرضاً لرؤية التوصيات الذكية.</p>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
             <h4 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
               <span>📢</span> الترويج عبر القنوات
             </h4>
             <div className="space-y-3">
               <button className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center group-hover:bg-pink-100 transition-colors">📸</div>
                   <span className="text-xs font-bold text-slate-600">نشر على Instagram</span>
                 </div>
                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
               </button>
               <button className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-green-50 text-green-500 flex items-center justify-center group-hover:bg-green-100 transition-colors">💬</div>
                   <span className="text-xs font-bold text-slate-600">إرسال عبر WhatsApp</span>
                 </div>
                 <div className="w-2 h-2 bg-slate-200 rounded-full"></div>
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantDashboard;
