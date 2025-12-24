
import React, { useState, useMemo, useEffect } from 'react';
import { AppUser, Deal } from './types';
import { MOCK_DEALS, CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import DealCard from './components/DealCard';
import MerchantDashboard from './components/MerchantDashboard';
import DealModal from './components/DealModal';
import AdminDashboard from './components/AdminDashboard';
import AuthScreen from './components/AuthScreen';
import UserProfile from './components/UserProfile';
import { getUserRecommendations } from './geminiService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [view, setView] = useState<'home' | 'saved' | 'profile'>('home');
  const [deals, setDeals] = useState<Deal[]>(MOCK_DEALS);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedDealIds, setSavedDealIds] = useState<Set<string>>(new Set());
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [userAiInsight, setUserAiInsight] = useState<string>('');
  const [isInsightLoading, setIsInsightLoading] = useState(false);

  // Sync AI Insight for user
  useEffect(() => {
    if (currentUser?.role === 'user' && savedDealIds.size > 0) {
      loadUserInsight();
    } else {
      setUserAiInsight('');
    }
  }, [savedDealIds, currentUser]);

  const loadUserInsight = async () => {
    setIsInsightLoading(true);
    const savedDeals = deals.filter(d => savedDealIds.has(d.id));
    const insight = await getUserRecommendations(savedDeals);
    setUserAiInsight(insight);
    setIsInsightLoading(false);
  };

  const toggleSaveDeal = (id: string) => {
    setSavedDealIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAddDeal = (newDeal: Deal) => {
    setDeals(prev => [newDeal, ...prev]);
  };

  const handleDeleteDeal = (id: string) => {
    setDeals(prev => prev.filter(d => d.id !== id));
  };

  const handleVerifyMerchant = (name: string) => {
    setDeals(prev => prev.map(d => 
      d.merchantName === name ? { ...d, merchantVerified: true } : d
    ));
  };

  const filteredDeals = useMemo(() => {
    let result = deals;
    
    if (view === 'saved') {
      result = result.filter(d => savedDealIds.has(d.id));
    } else {
      if (selectedCategory !== 'الكل') {
        result = result.filter(d => d.category === selectedCategory);
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        result = result.filter(d => 
          d.title.toLowerCase().includes(query) || 
          d.merchantName.toLowerCase().includes(query)
        );
      }
    }
    
    return [...result].sort((a, b) => b.qualityScore - a.qualityScore);
  }, [deals, selectedCategory, searchQuery, view, savedDealIds]);

  if (!currentUser) {
    return <AuthScreen onLogin={setCurrentUser} />;
  }

  const renderContent = () => {
    if (currentUser.role === 'admin') {
      return (
        <AdminDashboard 
          deals={deals} 
          onDeleteDeal={handleDeleteDeal} 
          onVerifyMerchant={handleVerifyMerchant} 
        />
      );
    }

    if (currentUser.role === 'merchant') {
      return <MerchantDashboard deals={deals} onAddDeal={handleAddDeal} />;
    }

    // Role: User
    if (view === 'profile') {
      return <UserProfile user={currentUser} savedDealsCount={savedDealIds.size} />;
    }

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        {/* User Intelligence Panel */}
        {savedDealIds.size > 0 && view === 'home' && (
          <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 left-0 w-32 h-full bg-indigo-200/20 skew-x-12 -translate-x-16"></div>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm relative z-10">✨</div>
            <div className="flex-1 relative z-10">
               <h3 className="text-indigo-900 font-bold mb-1 flex items-center gap-2">
                 مساعد التوفير الذكي
                 <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full uppercase tracking-tighter">AI</span>
               </h3>
               {isInsightLoading ? (
                 <div className="h-4 bg-indigo-100 rounded w-2/3 animate-pulse"></div>
               ) : (
                 <p className="text-indigo-700 text-sm leading-relaxed">
                   {userAiInsight}
                 </p>
               )}
            </div>
            <button 
              onClick={() => setView('saved')}
              className="px-6 py-2 bg-white text-indigo-600 rounded-xl text-sm font-bold shadow-sm hover:shadow-md transition-all relative z-10"
            >
              عرض قائمة اهتمامي
            </button>
          </div>
        )}

        <header className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                {view === 'saved' ? 'قائمة اهتمامك' : 'اكتشف الصفقات الحقيقية'}
              </h2>
              <p className="text-slate-500 mt-1">
                {view === 'saved' ? 'العروض التي نالت إعجابك وتفكر في اقتنائها.' : 'عُروض يفرز لك آلاف الخصومات ليقدم لك الأصدق والأوفر فقط.'}
              </p>
            </div>
            
            {view !== 'saved' && (
              <div className="relative w-full md:w-80 group">
                <input 
                  type="text" 
                  placeholder="بحث عن منتج أو متجر..."
                  className="w-full px-5 py-3 pr-12 rounded-2xl bg-white border border-slate-200 shadow-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            )}
          </div>
          
          {view !== 'saved' && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 scale-105' : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50/30'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </header>

        {filteredDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDeals.map(deal => (
              <DealCard 
                key={deal.id} 
                deal={deal} 
                isSaved={savedDealIds.has(deal.id)}
                onToggleSave={toggleSaveDeal}
                onClick={(d) => setSelectedDeal(d)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-800">لم نجد ما تبحث عنه</h3>
            <p className="text-slate-500 mt-2 max-w-xs mx-auto">ربما يمكنك تغيير كلمات البحث أو اختيار فئة مختلفة، عُروض يحرص على تحديث الصفقات كل ساعة.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('الكل'); setView('home'); }}
              className="mt-8 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg active:scale-95"
            >
              استعادة جميع العروض
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen text-right selection:bg-indigo-100 selection:text-indigo-900" dir="rtl">
      <Navbar 
        user={currentUser}
        onLogout={() => setCurrentUser(null)}
        savedCount={savedDealIds.size} 
        onShowSaved={() => setView(view === 'saved' ? 'home' : 'saved')}
        onShowProfile={() => setView(view === 'profile' ? 'home' : 'profile')}
      />

      {selectedDeal && (
        <DealModal 
          deal={selectedDeal} 
          onClose={() => setSelectedDeal(null)} 
          isSaved={savedDealIds.has(selectedDeal.id)}
          onSave={() => toggleSaveDeal(selectedDeal.id)}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderContent()}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-right">
            <div className="md:col-span-2 space-y-6">
               <div className="flex items-center justify-center md:justify-start gap-3">
                 <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-indigo-500/20">ع</div>
                 <span className="text-white font-black text-3xl tracking-tighter">عُروض</span>
               </div>
               <p className="text-lg leading-relaxed text-slate-400 max-w-md">
                 المنصة الأولى لتقييم مصداقية العروض والخصومات في العالم العربي. نستخدم الذكاء الاصطناعي لنكون "عينك" الخبيرة في عالم التسوق.
               </p>
               <div className="flex justify-center md:justify-start gap-4">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-2xl border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 cursor-pointer transition-all duration-300">
                      <div className="w-5 h-5 bg-slate-700 rounded-md group-hover:bg-white transition-colors"></div>
                   </div>
                 ))}
               </div>
            </div>
            <div>
               <h4 className="text-white font-bold text-xl mb-8">استكشف</h4>
               <ul className="space-y-4 text-slate-500">
                 <li><a href="#" className="hover:text-indigo-400 transition-colors">عن عُروض</a></li>
                 <li><a href="#" className="hover:text-indigo-400 transition-colors">آلية التقييم</a></li>
                 <li><a href="#" className="hover:text-indigo-400 transition-colors">انضم كتاجر</a></li>
                 <li><a href="#" className="hover:text-indigo-400 transition-colors">الأسئلة الشائعة</a></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold text-xl mb-8">التواصل</h4>
               <ul className="space-y-4 text-slate-500">
                 <li>info@aruod.app</li>
                 <li>800-ARUOD-HELP</li>
                 <li>الرياض، المملكة العربية السعودية</li>
               </ul>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-600 font-medium">
             <div>© 2024 عُروض - نحمي قراراتك الشرائية.</div>
             <div className="flex gap-8">
               <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
               <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
