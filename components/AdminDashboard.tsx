
import React from 'react';
import { Deal, DealQuality } from '../types';
import DealQualityBadge from './DealQualityBadge';

interface Props {
  deals: Deal[];
  onDeleteDeal: (id: string) => void;
  onVerifyMerchant: (name: string) => void;
}

const AdminDashboard: React.FC<Props> = ({ deals, onDeleteDeal, onVerifyMerchant }) => {
  const weakDeals = deals.filter(d => d.quality === DealQuality.WEAK);
  const pendingMerchants = [
    { name: "متجر الأناقة", category: "أزياء", joinDate: "2024-05-10" },
    { name: "تقنية بلس", category: "إلكترونيات", joinDate: "2024-05-12" },
    { name: "عالم المنزل", category: "أثاث", joinDate: "2024-05-14" }
  ];

  const totalDeals = deals.length;
  const averageQuality = Math.round(deals.reduce((acc, d) => acc + d.qualityScore, 0) / (totalDeals || 1));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right" dir="rtl">
      <header>
        <h2 className="text-3xl font-black text-slate-900">لوحة تحكم الإدارة 🛡️</h2>
        <p className="text-slate-500">مراقبة جودة المنصة وإدارة المحتوى والتحقق من المتاجر</p>
      </header>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-sm mb-1">إجمالي الصفقات المنشورة</div>
          <div className="text-3xl font-black text-indigo-600">{totalDeals}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-sm mb-1">متوسط جودة المحتوى</div>
          <div className="text-3xl font-black text-green-600">%{averageQuality}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-sm mb-1">عروض تحت المراجعة (ضعيفة)</div>
          <div className="text-3xl font-black text-red-500">{weakDeals.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weak Deals Management */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">صفقات ضعيفة (تنبيه AI)</h3>
            <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-lg">يتطلب إجراء</span>
          </div>
          <div className="divide-y divide-slate-50">
            {weakDeals.length > 0 ? weakDeals.map(deal => (
              <div key={deal.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                <img src={deal.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">{deal.title}</div>
                  <div className="text-[10px] text-slate-500">{deal.merchantName}</div>
                </div>
                <div className="flex items-center gap-2">
                  <DealQualityBadge quality={deal.quality} score={deal.qualityScore} />
                  <button 
                    onClick={() => onDeleteDeal(deal.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="حذف العرض"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-10 text-center text-slate-400 text-sm italic">لا توجد صفقات ضعيفة حالياً. المنصة في حالة ممتازة!</div>
            )}
          </div>
        </div>

        {/* Merchant Verification */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">طلبات توثيق المتاجر</h3>
            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg">3 طلبات جديدة</span>
          </div>
          <div className="divide-y divide-slate-50">
            {pendingMerchants.map((merchant, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">
                    {merchant.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{merchant.name}</div>
                    <div className="text-[10px] text-slate-500">فئة: {merchant.category} • انضم: {merchant.joinDate}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onVerifyMerchant(merchant.name)}
                    className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all"
                  >
                    توثيق الآن
                  </button>
                  <button className="px-4 py-2 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all">
                    رفض
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
