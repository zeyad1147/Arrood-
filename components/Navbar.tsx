
import React from 'react';
import { AppUser } from '../types';

interface Props {
  user: AppUser | null;
  onLogout: () => void;
  savedCount: number;
  onShowSaved: () => void;
  onShowProfile: () => void;
}

const Navbar: React.FC<Props> = ({ user, onLogout, savedCount, onShowSaved, onShowProfile }) => {
  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-indigo-200 shadow-lg">
                ع
              </div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">عُروض</h1>
            </div>

            <div className="hidden md:flex gap-4">
              <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500 uppercase tracking-widest">
                {user.role === 'admin' ? 'الإدارة' : user.role === 'merchant' ? 'لوحة التاجر' : 'تصفح الصفقات'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user.role === 'user' && (
              <button 
                onClick={onShowSaved}
                className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                title="قائمة الاهتمام"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                {savedCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {savedCount}
                  </span>
                )}
              </button>
            )}
            
            <div className="flex items-center gap-3 pr-4 border-r border-slate-200">
               <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-900">{user.name}</div>
                  <button onClick={onLogout} className="text-[10px] text-red-500 hover:underline">تسجيل خروج</button>
               </div>
               <div 
                 onClick={onShowProfile}
                 className="w-9 h-9 rounded-xl bg-slate-200 flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all shadow-sm"
               >
                  <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
