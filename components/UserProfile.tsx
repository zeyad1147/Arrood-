
import React from 'react';
import { AppUser } from '../types';

interface Props {
  user: AppUser;
  savedDealsCount: number;
}

const UserProfile: React.FC<Props> = ({ user, savedDealsCount }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-right" dir="rtl">
      <header className="flex items-center gap-6 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="relative">
          <img src={user.avatar} className="w-24 h-24 rounded-3xl object-cover ring-4 ring-indigo-50" />
          <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-black text-slate-900">{user.name}</h2>
          <p className="text-slate-500">{user.email}</p>
          <div className="mt-4 flex gap-4">
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">عروض مهتم بها</div>
              <div className="text-xl font-black text-indigo-600">{savedDealsCount}</div>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">نقاط المكافأة</div>
              <div className="text-xl font-black text-green-600">450</div>
            </div>
          </div>
        </div>
        <button className="px-6 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
          تعديل الملف
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span>⚙️</span> إعدادات الحساب
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors">
              <div className="text-sm text-slate-700">تغيير كلمة المرور</div>
              <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors">
              <div className="text-sm text-slate-700">تفضيلات الإشعارات</div>
              <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors">
              <div className="text-sm text-slate-700">ربط حسابات التواصل الاجتماعي</div>
              <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-indigo-900 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mt-16"></div>
          <h3 className="font-bold text-lg mb-2 relative">عُروض المميز (Aruod Premium)</h3>
          <p className="text-sm text-indigo-200 mb-6 relative leading-relaxed">احصل على تنبيهات حصرية للصفقات التي تتجاوز جودتها 95% قبل الجميع بـ 24 ساعة.</p>
          <button className="w-full py-3 bg-white text-indigo-900 rounded-xl font-bold shadow-lg shadow-black/20 hover:bg-indigo-50 transition-all relative">
            اشترك الآن - 19 ر.س/شهرياً
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
