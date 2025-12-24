
import React, { useState } from 'react';
import { AppRole, AppUser } from '../types';

interface Props {
  onLogin: (user: AppUser) => void;
}

const AuthScreen: React.FC<Props> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<AppRole>('user');

  const handleLogin = () => {
    const mockUser: AppUser = {
      id: Math.random().toString(),
      name: selectedRole === 'admin' ? 'مدير المنصة' : selectedRole === 'merchant' ? 'متجر الخطوات' : 'أحمد محمد',
      email: `${selectedRole}@aruod.app`,
      role: selectedRole,
      avatar: `https://picsum.photos/seed/${selectedRole}/100`
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
        <div className="p-8 text-center bg-indigo-600 text-white">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-indigo-600 font-black text-3xl mx-auto mb-4 shadow-lg">
            ع
          </div>
          <h1 className="text-2xl font-black mb-2">مرحباً بك في عُروض</h1>
          <p className="text-indigo-100 text-sm">منصة الصفقات الذكية الموثوقة</p>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 block mb-4">اختر نوع الدخول للمتابعة:</label>
            
            <button 
              onClick={() => setSelectedRole('user')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${selectedRole === 'user' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'}`}
            >
              <span className="text-2xl">🛍️</span>
              <div className="text-right">
                <div className="font-bold text-slate-900">حساب متسوق</div>
                <div className="text-xs text-slate-500">اكتشف أفضل العروض الحقيقية</div>
              </div>
            </button>

            <button 
              onClick={() => setSelectedRole('merchant')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${selectedRole === 'merchant' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'}`}
            >
              <span className="text-2xl">🏪</span>
              <div className="text-right">
                <div className="font-bold text-slate-900">حساب تاجر</div>
                <div className="text-xs text-slate-500">أنشئ عروضك وحلل أداءك</div>
              </div>
            </button>

            <button 
              onClick={() => setSelectedRole('admin')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${selectedRole === 'admin' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'}`}
            >
              <span className="text-2xl">🛡️</span>
              <div className="text-right">
                <div className="font-bold text-slate-900">لوحة الإدارة</div>
                <div className="text-xs text-slate-500">إدارة المنصة والتحقق من الجودة</div>
              </div>
            </button>
          </div>

          <button 
            onClick={handleLogin}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all transform active:scale-[0.98]"
          >
            دخول سريع (نسخة تجريبية)
          </button>
          
          <p className="text-center text-xs text-slate-400">
            بالدخول للمنصة، أنت توافق على شروط الخدمة وسياسة الخصوصية.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
