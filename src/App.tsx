import React, { useState } from 'react';
import { Compass, Sparkles, HelpCircle, AlertCircle, Quote, Github, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserInfo, NamingReport, GeneratedName } from './types';
import InputForm from './components/InputForm';
import ReportView from './components/ReportView';
import CheckoutModal from './components/CheckoutModal';
import PosterModal from './components/PosterModal';
import Sidebar from './components/Sidebar';

export default function App() {
  const [step, setStep] = useState<'form' | 'loading' | 'report'>('form');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [report, setReport] = useState<NamingReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorString, setErrorString] = useState<string | null>(null);

  // Defaulting to Dark Mode ("乾坤夜境") first for strong mystical metaphysics design.
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Ecosystem Navigation and Layout state
  const [currentModuleId, setCurrentModuleId] = useState<string>('baby-naming');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Shared Favorites tracking Top-3 list (lifted state)
  const [favorites, setFavorites] = useState<string[]>([]);

  // Unlocking report tiers for internal payment preview
  const [unlockedTiers, setUnlockedTiers] = useState({
    basic: false,
    premium: false,
    expert: false
  });

  // Modals state
  const [activePosterName, setActivePosterName] = useState<GeneratedName | null>(null);
  const [activeCheckoutTier, setActiveCheckoutTier] = useState<'basic' | 'premium' | 'expert' | null>(null);

  const handleFormSubmit = async (info: UserInfo) => {
    setUserInfo(info);
    setErrorString(null);
    setStep('loading');
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate-names', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(info),
      });

      if (!response.ok) {
        throw new Error(`服务推演错误：${response.statusText}`);
      }

      const data = await response.json();
      setReport(data);
      setStep('report');
    } catch (err: any) {
      console.error(err);
      setErrorString(err.message || '服务器正处于天轨重校中，请稍后再试');
      setStep('form');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenPoster = (name: GeneratedName) => {
    setActivePosterName(name);
  };

  const handleOpenCheckout = (tier: 'basic' | 'premium' | 'expert') => {
    setActiveCheckoutTier(tier);
  };

  const handlePaymentSuccess = (tier: 'basic' | 'premium' | 'expert') => {
    setUnlockedTiers(prev => ({
      ...prev,
      [tier]: true
    }));
    // Also upgrade premium to basic if you bought premium directly
    if (tier === 'premium') {
      setUnlockedTiers(prev => ({ ...prev, basic: true, premium: true }));
    }
    // Expert unlocks all
    if (tier === 'expert') {
      setUnlockedTiers({ basic: true, premium: true, expert: true });
    }
    alert(`🎉 家和万事兴！您已成功解锁【${tier === 'basic' ? '八字精算详解' : tier === 'premium' ? '至尊起名升阶包' : '人工起名定制方案'}】。`);
  };

  const handleUnlockSharing = () => {
    // Sharing unlocks standard names
    setUnlockedTiers(prev => ({
      ...prev,
      premium: true
    }));
  };

  const handleToggleFavorite = (fullName: string) => {
    if (favorites.includes(fullName)) {
      setFavorites(prev => prev.filter(id => id !== fullName));
    } else {
      if (favorites.length >= 3) {
        alert("备选库已满：结合传统易学意蕴建议，精选Top 3进行家庭最终讨论，最利子孙福祉。");
        return;
      }
      setFavorites(prev => [...prev, fullName]);
    }
  };

  const handleReset = () => {
    setStep('form');
    setReport(null);
    setUserInfo(null);
    setErrorString(null);
  };

  const loadingLines = [
    "正在开启紫微星斗仪，锁定宝宝降诞轨道...",
    "正在换算公历生日阴历八字配比...",
    "正在检索计算金、木、水、火、土五行强弱状态...",
    "正在匹配本命喜用神，筛补本源能量缺隙...",
    "正在召集万卷经史，自《诗经》《楚辞》唐诗宋词寻撷名句...",
    "正在测算天格、人格、地格、总格三才五行笔画吉凶...",
    "大师起批，撰写开运字义、音律节奏和抱负标签...",
    "乾坤图定，福禄万寿起名册正在展开..."
  ];

  const [loadingLineIndex, setLoadingLineIndex] = React.useState(0);

  // Periodically change loading line for visual immersion
  React.useEffect(() => {
    if (step === 'loading') {
      const interval = setInterval(() => {
        setLoadingLineIndex((prev) => (prev + 1) % loadingLines.length);
      }, 2500);
      return () => clearInterval(interval);
    } else {
      setLoadingLineIndex(0);
    }
  }, [step]);

  return (
    <div className={`min-h-screen flex transition-colors duration-500 selection:bg-amber-500/20 selection:text-amber-200 ${
      isDarkMode 
        ? "mystic-dark-bg text-stone-200" 
        : "bg-stone-100 text-stone-900"
    }`}>
      
      {/* 🧭 Sidebar Navigation - PC and mobile adaptive */}
      <Sidebar
        currentModuleId={currentModuleId}
        onSelectModule={(id) => setCurrentModuleId(id)}
        favoritesCount={favorites.length}
        isDarkMode={isDarkMode}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main viewport area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen justify-between relative">
        
        {/* Visual Top Border - Traditional Pekinese Amber Gold and Red */}
        <div className={`h-1.5 w-full transition-colors ${
          isDarkMode ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.6)]' : 'bg-red-700'
        }`} />

        {/* Main Navbar */}
        <header className={`sticky top-0 z-40 px-4 py-3 transition-all duration-500 ${
          isDarkMode 
            ? "bg-stone-950/80 border-b border-amber-500/15 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] text-stone-200" 
            : "bg-white/85 border-b border-stone-200 backdrop-blur-md shadow-sm text-stone-900"
        }`}>
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            {/* Left brand segment with Mobile Sidebar trigger */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsMobileSidebarOpen(true)}
                className={`md:hidden p-2 rounded-xl border transition-all cursor-pointer ${
                  isDarkMode 
                    ? "border-amber-500/20 bg-stone-900 text-amber-400 hover:bg-stone-850" 
                    : "border-stone-200 bg-white hover:bg-stone-100 text-stone-700"
                }`}
                title="打开生态星盘导航"
                id="hamburger-trigger"
              >
                <Compass className="w-5 h-5 animate-[spin_12s_linear_infinite]" />
              </button>

              <div className="flex items-center gap-2.5 cursor-pointer select-none" onClick={handleReset} id="navbar-brand">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-amber-50 shadow-md ${
                  isDarkMode ? 'bg-amber-600' : 'bg-red-700'
                }`}>
                  <span className="font-calligraphy text-xl font-bold tracking-tighter transform -rotate-3 select-none">名</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h1 className={`font-calligraphy font-black text-base sm:text-lg tracking-widest ${
                      isDarkMode ? 'vintage-gold-text filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]' : 'text-stone-900'
                    }`}>AI 玄名馆</h1>
                    <span className={`text-[9px] font-bold px-2 py-0.2 rounded border ${
                      isDarkMode 
                        ? "bg-amber-950/40 text-amber-300 border-amber-500/30" 
                        : "bg-red-50 text-red-700 border-red-200/50"
                    }`}>大师命理版</span>
                  </div>
                  <p className={`hidden xs:block text-[9px] font-sans tracking-wide leading-none mt-1 ${
                    isDarkMode ? 'text-stone-400' : 'text-stone-500'
                  }`}>生辰八字 · 五行宿曜 · 康熙字典八十一五格剖像</p>
                </div>
              </div>
            </div>

            {/* Right navigation menu controls */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Elegant Chinese Vintage Theme Toggle Toggler */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] font-sans font-bold cursor-pointer transition-all duration-300 border ${
                  isDarkMode
                    ? 'border-amber-500/30 bg-amber-955/30 bg-amber-950/40 text-amber-305 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : 'border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-700'
                }`}
                title="切换昼夜乾坤"
                id="theme-toggler"
              >
                <span className="text-xs select-none">{isDarkMode ? '☯️' : '📜'}</span>
                <span>{isDarkMode ? '太极星夜' : '学风卷昼'}</span>
              </button>

              <span className={`hidden lg:inline-block text-[11px] font-sans ${isDarkMode ? 'text-stone-550' : 'text-stone-400'}`}>
                2026 丙午马年 · 御笔开命起运
              </span>
              <div className={`w-[1px] h-4 hidden lg:block ${isDarkMode ? 'bg-stone-800' : 'bg-stone-200'}`} />
              
              <span className={`text-xs border px-2.5 py-1 rounded-full font-serif flex items-center gap-1 ${
                isDarkMode 
                  ? 'bg-amber-950/30 border-amber-500/15 text-amber-300' 
                  : 'bg-amber-50 text-amber-800 border-amber-200/60'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                玄机常清
              </span>
            </div>
          </div>
        </header>

        {/* Body Content Stage */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 py-8">
          
          {errorString && (
            <div className={`w-full max-w-2xl p-4 rounded-2xl mb-6 flex items-start gap-2 text-xs border ${
              isDarkMode 
                ? 'bg-red-950/30 border-red-900/40 text-red-200' 
                : 'bg-red-50 border-red-200 text-red-800'
            }`}>
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <div>
                <strong>天轨观测异常提醒：</strong> {errorString}
                <p className="text-[10px] text-red-400/80 mt-1">请重试或联络玄关，系统正在为您自动启用本地高吉度大模型辅助极速生成。</p>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            
            {step === 'form' && (
              <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} isDarkMode={isDarkMode} />
            )}

            {step === 'loading' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className={`w-full max-w-sm border p-8 shadow-2xl text-center flex flex-col items-center justify-center rounded-3xl relative overflow-hidden font-serif ${
                  isDarkMode 
                    ? "bg-stone-950 border-amber-500/20 text-stone-100 shadow-[0_0_40px_rgba(245,158,11,0.15)]" 
                    : "bg-stone-50 border-amber-200/50 text-stone-900 parchment-bg"
                }`}
                id="traditional-loading-stage"
              >
                {/* Rotating Calligraphic Circle */}
                <div className="relative mb-8 w-24 h-24 flex items-center justify-center">
                  {/* Outer spin rings */}
                  <div className={`absolute inset-0 border-4 border-dashed rounded-full animate-spin [animation-duration:15s] ${
                    isDarkMode ? 'border-amber-500/20' : 'border-stone-250 border-stone-200'
                  }`} />
                  <div className={`absolute inset-2 border-2 border-dashed rounded-full animate-spin [animation-duration:8s] [animation-direction:reverse] ${
                    isDarkMode ? 'border-amber-400/30' : 'border-red-700/30'
                  }`} />
                  
                  {/* Core stamp */}
                  <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center animate-pulse ${
                    isDarkMode 
                      ? 'bg-stone-900 text-amber-400 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.35)]' 
                      : 'bg-red-50 border-red-700 text-red-700'
                  }`}>
                    <span className="font-calligraphy font-extrabold text-2.5xl tracking-normal transform rotate-6 select-none font-bold">
                      卦
                    </span>
                  </div>
                </div>

                {/* Dynamic loading label steps */}
                <div className="space-y-4 max-w-xs h-20">
                  <h3 className={`text-base font-bold font-calligraphy tracking-widest animate-pulse ${
                    isDarkMode ? 'text-amber-300' : 'text-stone-900'
                  }`}>
                    大衍天演算法推算中
                  </h3>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingLineIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`text-[11px] font-sans tracking-wide leading-relaxed ${
                        isDarkMode ? 'text-stone-400' : 'text-stone-500'
                      }`}
                    >
                      {loadingLines[loadingLineIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Traditional background watermark characters */}
                <div className={`absolute top-1/2 left-4 -translate-y-1/2 text-[48px] font-calligraphy writing-mode-vertical uppercase pointer-events-none select-none ${
                  isDarkMode ? 'text-amber-500/5' : 'text-stone-200/30'
                }`}>
                  天命
                </div>
                <div className={`absolute top-1/2 right-4 -translate-y-1/2 text-[48px] font-calligraphy writing-mode-vertical uppercase pointer-events-none select-none ${
                  isDarkMode ? 'text-amber-500/5' : 'text-stone-200/30'
                }`}>
                  地格
                </div>
              </motion.div>
            )}

            {step === 'report' && report && (
              <ReportView
                report={report}
                onBack={handleReset}
                onOpenPoster={handleOpenPoster}
                onOpenCheckout={handleOpenCheckout}
                unlockedTiers={unlockedTiers}
                onUnlockSharing={handleUnlockSharing}
                isDarkMode={isDarkMode}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

          </AnimatePresence>
        </main>

        {/* Styled traditional footer */}
        <footer className={`py-6 px-4 border-t transition-colors duration-500 ${
          isDarkMode 
            ? "bg-stone-950/90 border-amber-500/10 text-stone-500" 
            : "bg-stone-50 border-stone-200 text-stone-400"
        }`}>
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[11px]">
            <div className="flex items-center gap-1.5 font-serif">
              <span className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-amber-500' : 'bg-red-700'}`} />
              <span>© 2026 AI玄名馆. 智能易理星宿配合高阶文学字库推排. All Rights Reserved.</span>
            </div>

            <div className="flex gap-4">
              <span className="hover:text-stone-300 transition-colors cursor-help" title="依循《周易学》《渊海子平》测八字旺衰">周易源典引证</span>
              <span>·</span>
              <span className="hover:text-stone-300 transition-colors cursor-help" title="采用《康熙字典》源流画法核算五格三才画字">康熙画校</span>
              <span>·</span>
              <span className="hover:text-stone-300 transition-colors cursor-help" title="本测评内容供国学起名参考：子孙福泽，需父慈子睦、行善积德方为上上签">平台寄语</span>
            </div>
          </div>
        </footer>

      </div>

      {/* Embedded interactive modals */}
      <CheckoutModal
        isOpen={activeCheckoutTier !== null}
        onClose={() => setActiveCheckoutTier(null)}
        tier={activeCheckoutTier || 'basic'}
        onSuccess={handlePaymentSuccess}
        surname={userInfo?.surname || '李'}
      />

      <PosterModal
        isOpen={activePosterName !== null}
        onClose={() => setActivePosterName(null)}
        nameData={activePosterName}
        baziData={report ? report.bazi : null}
      />

    </div>
  );
}
