import React, { useState } from 'react';
import { 
  ArrowLeft, Compass, Bookmark, BookmarkCheck, Share2, Sparkles, 
  Crown, Lock, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, HelpCircle, 
  RefreshCw, TrendingUp, Sparkles as StarIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NamingReport, GeneratedName, BaziResult } from '../types';

interface ReportViewProps {
  report: NamingReport;
  onBack: () => void;
  onOpenPoster: (name: GeneratedName) => void;
  onOpenCheckout: (tier: 'basic' | 'premium' | 'expert') => void;
  unlockedTiers: {
    basic: boolean;
    premium: boolean;
    expert: boolean;
  };
  onUnlockSharing: () => void;
  isDarkMode?: boolean;
  favorites: string[];
  onToggleFavorite: (fullName: string) => void;
}

export default function ReportView({ 
  report, onBack, onOpenPoster, onOpenCheckout, unlockedTiers, onUnlockSharing, isDarkMode = true,
  favorites, onToggleFavorite
}: ReportViewProps) {
  const { userInfo, bazi, names } = report;
  const [expandedNameId, setExpandedNameId] = useState<string | null>(names[0]?.fullName || null);
  const [sharingCount, setSharingCount] = useState(0);
  const [activeTab, setActiveTab] = useState<'names' | 'bazi'>('names');

  const toggleFavorite = (fullName: string) => {
    onToggleFavorite(fullName);
  };

  const isUnlocked = (index: number) => {
    // First 3 names are always free, subsequent ones require shares or premium tiers
    if (index < 3) return true;
    if (unlockedTiers.premium || unlockedTiers.expert) return true;
    if (sharingCount >= 1) return true; // Unlock through social sharing
    return false;
  };

  const handleShareToUnlock = () => {
    onUnlockSharing();
    setSharingCount(prev => prev + 1);
    alert("✨ 分享福缘成功！「AI玄名馆」已为您解锁专属吉名备选方案。");
  };

  const getElementColor = (el: string) => {
    switch (el) {
      case '金': 
        return isDarkMode 
          ? { bg: 'bg-amber-950/40', border: 'border-amber-500/30', text: 'text-amber-300', bar: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' }
          : { bg: 'bg-amber-100/60', border: 'border-amber-300', text: 'text-amber-800', bar: 'bg-amber-600' };
      case '木': 
        return isDarkMode 
          ? { bg: 'bg-emerald-950/40', border: 'border-emerald-500/30', text: 'text-emerald-300', bar: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' }
          : { bg: 'bg-emerald-100/60', border: 'border-emerald-300', text: 'text-emerald-800', bar: 'bg-emerald-600' };
      case '水': 
        return isDarkMode 
          ? { bg: 'bg-blue-950/40', border: 'border-blue-500/30', text: 'text-blue-300', bar: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' }
          : { bg: 'bg-blue-100/60', border: 'border-blue-300', text: 'text-blue-800', bar: 'bg-blue-600' };
      case '火': 
        return isDarkMode 
          ? { bg: 'bg-red-950/40', border: 'border-red-500/30', text: 'text-red-300', bar: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' }
          : { bg: 'bg-red-100/60', border: 'border-red-300', text: 'text-red-800', bar: 'bg-red-600' };
      case '土': 
        return isDarkMode 
          ? { bg: 'bg-stone-900/60', border: 'border-amber-700/35', text: 'text-amber-200/90', bar: 'bg-amber-700 shadow-[0_0_8px_rgba(180,83,9,0.5)]' }
          : { bg: 'bg-amber-200/40', border: 'border-amber-300', text: 'text-amber-850', bar: 'bg-amber-700' };
      default: 
        return { bg: 'bg-stone-100', border: 'border-stone-200', text: 'text-stone-800', bar: 'bg-stone-500' };
    }
  };

  return (
    <div className={`w-full max-w-4xl space-y-6 pb-12 font-serif transition-colors duration-500 ${
      isDarkMode ? "text-stone-300" : "text-stone-805"
    }`} id="report-view-root">
      
      {/* Upper Navigation & Status */}
      <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border rounded-2xl ${
        isDarkMode 
          ? "bg-stone-900/50 border-amber-500/10 text-stone-200 shadow-md backdrop-blur-md" 
          : "bg-stone-50 border-stone-250/50 text-stone-900"
      }`}>
        <button
          onClick={onBack}
          className={`flex items-center gap-1.5 text-xs font-sans border py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
            isDarkMode 
              ? "border-amber-500/25 text-amber-300 hover:bg-amber-950/30 hover:text-amber-100" 
              : "border-stone-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
          }`}
          id="back-to-input-form"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>重校天轨 / 修改生日</span>
        </button>

        <div className="flex items-center gap-3 text-xs font-sans">
          <span className={isDarkMode ? 'text-stone-400' : 'text-stone-500'}>当前天相测算：</span>
          <span className={`inline-block px-2.5 py-0.5 font-semibold border rounded-md ${
            isDarkMode 
              ? "bg-amber-950/30 text-amber-300 border-amber-500/20" 
              : "bg-amber-50 text-amber-850 border-amber-200/50"
          }`}>
            {userInfo.surname} 氏尊府 · {userInfo.gender === 'boy' ? '福泽乾公子' : userInfo.gender === 'girl' ? '千金坤淑女' : '福星福宝'}
          </span>
          <span className="text-stone-400">|</span>
          <span className={isDarkMode ? 'text-stone-300' : 'text-stone-500'}>时辰：{userInfo.birthTime || '吉时（子时）'}</span>
        </div>
      </div>

      {/* Grid: Baby Brief and Top 3 Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: General Fate Information Card */}
        <div className={`md:col-span-2 border rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-lg ${
          isDarkMode 
            ? "bg-stone-950/80 border-amber-500/20" 
            : "bg-stone-50 border-amber-200/55 parchment-bg"
        }`}>
          {/* Decorative constellation element in background for Dark mode metaphysic style */}
          {isDarkMode && (
            <div className="absolute right-[-20px] top-[-20px] w-32 h-32 opacity-[0.06] border border-amber-400 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
          )}

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-[10px] uppercase tracking-widest font-sans ${isDarkMode ? 'text-amber-500/70' : 'text-stone-400'}`}>
                Auspicious Destiny Chart
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 font-bold border rounded-full ${
                isDarkMode ? 'bg-amber-950/50 text-amber-300 border-amber-500/30' : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                太岁岁星：丙午马年
              </span>
            </div>
            
            <div className="flex items-baseline gap-2 mb-2">
              <h1 className={`text-2.5xl font-calligraphy font-semibold ${
                isDarkMode ? 'vintage-gold-text filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]' : 'text-stone-950'
              }`}>
                生辰命盘推演报告
              </h1>
              <span className={`text-xs font-sans ${isDarkMode ? 'text-stone-400' : 'text-stone-500'}`}>
                (公历生日: {userInfo.birthDate})
              </span>
            </div>

            <p className={`text-xs leading-relaxed font-sans mb-4 ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
              对应农历：<span className={`font-serif font-bold ${isDarkMode ? 'text-amber-200' : 'text-stone-850'}`}>{bazi.lunarDate}</span>。经由阴阳干支五行法则换算出的本命精细配比，结合用神，方能大展经纶。
            </p>

            {/* Micro Bazi Stamps with highly intense classical graphics */}
            <div className="grid grid-cols-4 gap-3 text-center my-4" id="bazi-board-4">
              {[
                { title: '年柱', value: bazi.eightCharacters.year, desc: '祖荫根基' },
                { title: '月柱', value: bazi.eightCharacters.month, desc: '父母缘分' },
                { title: '日柱', value: bazi.eightCharacters.day, desc: '日元本我', primary: true },
                { title: '时柱', value: bazi.eightCharacters.hour, desc: '晚辈子女' }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`border p-2.5 rounded-xl transition-all duration-300 shadow-sm ${
                    item.primary
                      ? isDarkMode 
                        ? 'bg-amber-950/30 border-amber-500/50 text-amber-200 ring-2 ring-amber-500/10' 
                        : 'bg-red-50/60 border-red-300 text-red-900 ring-2 ring-red-500/10'
                      : isDarkMode
                        ? 'bg-stone-900 border-stone-800 text-stone-100'
                        : 'bg-white border-stone-200 text-stone-900 hover:border-amber-300'
                  }`}
                >
                  <span className={`text-[9px] block font-sans ${isDarkMode ? 'text-stone-450 text-stone-400' : 'text-stone-400'}`}>
                    {item.title}
                  </span>
                  <span className={`font-calligraphy font-extrabold text-xl block my-1 ${
                    item.primary 
                      ? 'text-red-650 text-amber-400' 
                      : isDarkMode ? 'text-stone-200' : 'text-amber-955 text-amber-900'
                  }`}>
                    {item.value}
                  </span>
                  <span className={`text-[9px] block font-sans ${isDarkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`pt-4 border-t flex items-center justify-between text-xs font-sans ${
            isDarkMode ? "border-stone-850" : "border-stone-200/60"
          }`}>
            <span className={isDarkMode ? 'text-amber-550 text-amber-400' : 'text-stone-500'}>吉祥命格辅色配合：</span>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 block" />水蓝色</span>
              <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 block" />松柏青</span>
              <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-800 block" />玄黛黑</span>
            </div>
          </div>
        </div>

        {/* Right: Comparative TOP 3 Selected Panel */}
        <div className={`border rounded-3xl p-5 flex flex-col justify-between shadow-lg ${
          isDarkMode 
            ? "bg-stone-950/80 border-amber-500/20" 
            : "bg-stone-50 border-stone-250/50"
        }`}>
          <div>
            <div className={`flex items-center justify-between mb-3 pb-2 border-b ${
              isDarkMode ? 'border-amber-500/10' : 'border-stone-200/60'
            }`}>
              <h3 className={`text-xs font-bold flex items-center gap-1 ${isDarkMode ? 'text-amber-300' : 'text-stone-800'}`}>
                <Bookmark className="w-4 h-4 text-red-600 shrink-0" />
                吉祥备中意库 (Top 3)
              </h3>
              <span className="text-[10px] font-sans text-stone-400">{favorites.length}/3 已选</span>
            </div>

            {favorites.length === 0 ? (
              <div className="py-8 text-center text-stone-400">
                <p className="text-xs">尚待藏选吉名</p>
                <p className="text-[10px] font-sans mt-1.5 leading-relaxed">
                  请在下方各个推荐字音意境卡片中，对中意的方案点击「喜爱书签」或「福卡」进行比选。
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {favorites.map((favName, i) => {
                  const matchObj = names.find(n => n.fullName === favName);
                  return (
                    <div 
                      key={favName} 
                      className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 ${
                        isDarkMode 
                          ? 'bg-stone-900 border-amber-500/15 text-stone-200 hover:border-amber-400' 
                          : 'bg-white border-stone-200 text-stone-900 hover:border-amber-200'
                      }`}
                      id={`fav-badge-${favName}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-red-700 text-amber-50 text-[10px] flex items-center justify-center font-bold">
                          {i + 1}
                        </span>
                        <div>
                          <span className="font-calligraphy font-extrabold text-sm block">{favName}</span>
                          <span className="text-[9px] text-stone-400 block font-sans">
                            (天格五格度：{matchObj?.scores.totalScore}分)
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(favName)}
                        className="text-stone-400 hover:text-red-500 p-1 rounded-md transition-colors cursor-pointer"
                        title="移出备选"
                      >
                        <BookmarkCheck className="w-4.5 h-4.5 text-red-650" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-stone-200/50 text-center">
            <span className="text-[10px] text-stone-400 font-sans block leading-relaxed">
              * 挑选出的Top 3名字最利于聚气汇福，适宜家庭共同决定。
            </span>
          </div>
        </div>
      </div>

      {/* Tabs navigation: Report names vs Destining analytics */}
      <div className={`flex border-b ${isDarkMode ? 'border-amber-500/10' : 'border-stone-200'}`}>
        <button
          onClick={() => setActiveTab('names')}
          className={`flex-1 py-4.5 font-bold text-center text-xs sm:text-sm relative transition-all cursor-pointer ${
            activeTab === 'names' 
              ? isDarkMode ? 'text-amber-300' : 'text-red-800' 
              : isDarkMode ? 'text-stone-500 hover:text-stone-350' : 'text-stone-400 hover:text-stone-600'
          }`}
          id="tab-names"
        >
          <span className="flex items-center justify-center gap-1.5 font-calligraphy tracking-widest text-[14px]">
            <Compass className="w-4 h-4 text-amber-500 animate-spin [animation-duration:12s]" />
            名门起运吉祥妙名推荐 ({names.length}枚)
          </span>
          {activeTab === 'names' && (
            <motion.div layoutId="underline" className={`absolute bottom-0 inset-x-0 h-[2.5px] ${isDarkMode ? 'bg-amber-400' : 'bg-red-700'}`} />
          )}
        </button>
        <button
          onClick={() => setActiveTab('bazi')}
          className={`flex-1 py-4.5 font-bold text-center text-xs sm:text-sm relative transition-all cursor-pointer ${
            activeTab === 'bazi' 
              ? isDarkMode ? 'text-amber-300' : 'text-red-800' 
              : isDarkMode ? 'text-stone-500 hover:text-stone-350' : 'text-stone-400 hover:text-stone-600'
          }`}
          id="tab-bazi"
        >
          <span className="flex items-center justify-center gap-1.5 font-calligraphy tracking-widest text-[14px]">
            ☯️ 五行喜用气势神煞详解
          </span>
          {activeTab === 'bazi' && (
            <motion.div layoutId="underline" className={`absolute bottom-0 inset-x-0 h-[2.5px] ${isDarkMode ? 'bg-amber-400' : 'bg-red-700'}`} />
          )}
        </button>
      </div>

      {activeTab === 'names' ? (
        <div className="space-y-6">
          {/* List of Names */}
          <div className="space-y-4">
            {names.map((name, index) => {
              const unlocked = isUnlocked(index);
              const isExpanded = expandedNameId === name.fullName;
              const hasFav = favorites.includes(name.fullName);

              return (
                <div 
                  key={name.fullName}
                  className={`border transition-all duration-300 rounded-2xl md:rounded-3xl shadow-md overflow-hidden ${
                    isExpanded 
                      ? isDarkMode 
                        ? 'border-amber-500/50 bg-stone-900 flex-col shadow-[0_0_15px_rgba(245,158,11,0.08)]' 
                        : 'border-amber-700/55 bg-stone-50' 
                      : isDarkMode 
                        ? 'border-stone-850 bg-stone-900/40 hover:border-amber-500/25 hover:bg-stone-900/60' 
                        : 'border-stone-200 bg-stone-50 hover:border-amber-400'
                  }`}
                  id={`name-card-wrapper-${name.fullName}`}
                >
                  {/* Name Card Header Bar */}
                  <div 
                    className="p-4 md:p-5 flex items-center justify-between cursor-pointer select-none"
                    onClick={() => { if (unlocked) setExpandedNameId(isExpanded ? null : name.fullName); }}
                    id={`toggle-name-${name.fullName}`}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      {/* Left circular rating stamp */}
                      <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex flex-col items-center justify-center border transition-colors ${
                        isDarkMode 
                          ? 'bg-stone-950 border-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.15)] text-amber-400' 
                          : 'bg-white border-stone-200 text-amber-900'
                      }`}>
                        {unlocked ? (
                          <>
                            <span className="text-lg md:text-xl font-bold font-serif leading-none">
                              {name.scores.totalScore}
                            </span>
                            <span className="text-[8px] text-stone-400 font-sans tracking-wide mt-0.5">大吉分数</span>
                          </>
                        ) : (
                          <Lock className="w-4 h-4 text-stone-500" />
                        )}
                      </div>

                      {/* Display name */}
                      <div>
                        {unlocked ? (
                          <div className="flex flex-col md:flex-row md:items-baseline gap-1">
                            <span className="font-calligraphy font-black text-xl md:text-2.5xl tracking-widest text-shadow-sm text-stone-100" style={{ color: isDarkMode ? '#fef08a' : '#1c1917' }}>
                              {name.fullName}
                            </span>
                            <span className={`text-xs ml-2 font-serif ${isDarkMode ? 'text-stone-400' : 'text-stone-500'}`}>
                              ({name.pinyin})
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="font-calligraphy font-extrabold text-xl text-stone-400 tracking-widest filter blur-[4px]">
                              {userInfo.surname}某某
                            </span>
                            <span className="text-[10px] text-stone-500 font-sans ml-2">(名命仙缘锁藏中)</span>
                          </div>
                        )}

                        {/* Elements flags & source badge */}
                        {unlocked && (
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-sans font-medium ${
                              isDarkMode ? 'bg-stone-800 text-stone-350 text-stone-300' : 'bg-stone-200/50 text-stone-600'
                            }`}>
                              典籍: {name.source.book}
                            </span>
                            {name.wuxingMatch.map((el, i) => {
                              const detail = getElementColor(el);
                              return (
                                <span 
                                  key={i} 
                                  className={`text-[9.5px] px-2 py-0.5 border ${detail.border} ${detail.bg} ${detail.text} font-serif rounded-md`}
                                >
                                  五行: {el}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right side check marks, locks state, trigger */}
                    <div className="flex items-center gap-3">
                      {unlocked ? (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(name.fullName);
                            }}
                            className={`p-1.5 rounded-lg border transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                              hasFav 
                                ? 'border-amber-450 bg-amber-500/10 text-red-500 shadow-sm' 
                                : isDarkMode ? 'border-stone-800 hover:bg-stone-800 text-stone-400' : 'border-stone-200 text-stone-450'
                            }`}
                            id={`fav-btn-${name.fullName}`}
                            title="收藏名属中意Top3"
                          >
                            {hasFav ? <BookmarkCheck className="w-5 h-5 text-amber-400 font-bold" /> : <Bookmark className="w-5 h-5" />}
                          </button>
                          
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); onOpenPoster(name); }}
                            className={`hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold active:scale-95 transition-all shadow-xs cursor-pointer ${
                              isDarkMode 
                                ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20' 
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                            id={`share-btn-${name.fullName}`}
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>开运福卡</span>
                          </button>

                          <div className="text-stone-400 p-1.5">
                            {isExpanded ? <ChevronUp className="w-5 h-5 text-amber-500/70" /> : <ChevronDown className="w-5 h-5" />}
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-sans font-bold bg-amber-955 bg-amber-950/20 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md">功德封存</span>
                          <Lock className="w-3.5 h-3.5 text-amber-400" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expanded Name Details */}
                  {unlocked && (
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className={`border-t transition-colors ${
                            isDarkMode ? 'border-stone-850 bg-stone-950/40 text-stone-300' : 'border-stone-200/80 bg-stone-50 text-stone-800'
                          }`}
                        >
                          <div className="p-4 md:p-6 space-y-6">
                            
                            {/* Score Breakdown Bars */}
                            <div>
                              <h4 className={`text-xs font-bold mb-3 flex items-center gap-1 ${isDarkMode ? 'text-amber-300' : 'text-stone-850'}`}>
                                <span className={`w-1 h-3 rounded-full ${isDarkMode ? 'bg-amber-400' : 'bg-red-700'}`} />
                                卦言五行音义综合精算评分
                              </h4>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                  { label: '五行补缺', score: name.scores.wuxing, color: isDarkMode ? 'bg-amber-405 bg-amber-500' : 'bg-emerald-600', desc: '喜用调和度' },
                                  { label: '三才五格', score: name.scores.wugeli, color: isDarkMode ? 'bg-amber-405 bg-amber-500' : 'bg-indigo-600', desc: '名位笔画' },
                                  { label: '音律节奏', score: name.scores.yinyang, color: isDarkMode ? 'bg-amber-450 bg-amber-500' : 'bg-amber-600', desc: '响亮好读' },
                                  { label: '国风内涵', score: name.scores.cultural, color: isDarkMode ? 'bg-amber-455 bg-amber-500' : 'bg-red-650 bg-red-600', desc: '诗意典章' },
                                ].map((scItem, idx) => (
                                  <div 
                                    key={idx} 
                                    className={`border p-3 rounded-xl shadow-xs ${
                                      isDarkMode ? 'bg-stone-900 border-stone-800/80' : 'bg-white border-stone-200'
                                    }`}
                                  >
                                    <span className="text-[10px] text-stone-400 block font-sans">{scItem.label}</span>
                                    <div className="flex items-baseline justify-between mt-0.5">
                                      <span className={`text-base font-extrabold font-serif ${isDarkMode ? 'text-amber-300' : 'text-stone-900'}`}>{scItem.score}分</span>
                                      <span className="text-[8.5px] text-stone-400 font-sans">{scItem.desc}</span>
                                    </div>
                                    <div className={`w-full h-1 rounded-full mt-2 overflow-hidden ${isDarkMode ? 'bg-stone-950' : 'bg-stone-150'}`}>
                                      <div className={`h-full ${scItem.color}`} style={{ width: `${scItem.score}%` }} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Cultural citation */}
                            <div className={`p-4 rounded-2xl border ${
                              isDarkMode 
                                ? 'bg-amber-955/20 border-amber-500/20' 
                                : 'bg-amber-50/15 border-amber-900/10 parchment-bg'
                            }`}>
                              <span className={`text-[9.5px] uppercase tracking-wider font-semibold block mb-1 ${isDarkMode ? 'text-amber-400' : 'text-amber-800'}`}>
                                典籍古文字句（引自《{name.source.book}》）
                              </span>
                              <div className="my-2 p-1 text-center">
                                <span className={`font-calligraphy text-lg md:text-xl border-b-2 border-dotted pb-1 inline-block select-all ${
                                  isDarkMode ? 'vintage-gold-text border-amber-600' : 'text-stone-900 border-red-500'
                                }`}>
                                  “{name.source.quote}”
                                </span>
                              </div>
                              <p className={`text-[11px] mt-2 font-serif leading-relaxed ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>
                                <strong className={isDarkMode ? 'text-amber-200' : 'text-stone-850'}>易经国学释析：</strong>
                                {name.source.interpretation}
                              </p>
                            </div>

                            {/* Deep Character Analysis */}
                            <div className="space-y-1.5">
                              <h5 className={`text-xs font-bold ${isDarkMode ? 'text-amber-305 text-amber-300' : 'text-stone-850'}`}>名学仙师寄语格局</h5>
                              <p className={`text-xs leading-relaxed font-sans ${isDarkMode ? 'text-stone-300' : 'text-stone-600'}`}>{name.analysis}</p>
                            </div>

                            {/* Detailed Three Talents Five Grids Table */}
                            <div>
                              <h4 className={`text-xs font-bold mb-2.5 flex items-center gap-1 ${isDarkMode ? 'text-amber-300' : 'text-stone-850'}`}>
                                <span className={`w-1 h-3 rounded-full ${isDarkMode ? 'bg-amber-450 bg-amber-400' : 'bg-red-700'}`} />
                                康熙字典字理康熙笔画 · 姓名五格吉凶剖解
                              </h4>
                              <div className="overflow-x-auto">
                                <table className={`w-full text-[11px] border rounded-xl overflow-hidden font-sans ${
                                  isDarkMode ? 'border-stone-800' : 'border-stone-200'
                                }`}>
                                  <thead>
                                    <tr className={`text-left border-b ${
                                      isDarkMode ? 'bg-stone-900 text-stone-400 border-stone-800' : 'bg-stone-100 text-stone-500 border-stone-200'
                                    }`}>
                                      <th className="py-2.5 px-3">格局数格</th>
                                      <th className="py-2.5 px-3">繁体笔数</th>
                                      <th className="py-2.5 px-3 text-center">命理吉位</th>
                                      <th className="py-2.5 px-3">万物自然对应与释义</th>
                                    </tr>
                                  </thead>
                                  <tbody className={`divide-y ${
                                    isDarkMode ? 'divide-stone-800 bg-stone-950/40 text-stone-300' : 'divide-stone-200/60 bg-white'
                                  }`}>
                                    {name.wugeliDetails.map((grid, gIdx) => (
                                      <tr key={gIdx} className={isDarkMode ? 'hover:bg-amber-900/5' : 'hover:bg-amber-100/10'}>
                                        <td className="py-2.5 px-3 font-semibold">{grid.gridName}</td>
                                        <td className="py-2.5 px-3 font-mono">{grid.strokes} 画</td>
                                        <td className="py-2.5 px-3 text-center">
                                          <span className={`inline-block px-2 py-0.5 rounded text-[9.5px] font-bold ${
                                            grid.fortune.includes('吉') 
                                              ? isDarkMode 
                                                ? 'bg-amber-950/60 text-amber-300 border border-amber-500/20' 
                                                : 'bg-emerald-50 text-emerald-800 border border-emerald-250 border-emerald-200' 
                                              : 'bg-stone-100 text-stone-500'
                                          }`}>
                                            {grid.fortune}
                                          </span>
                                        </td>
                                        <td className="py-2.5 px-3 font-serif leading-relaxed text-stone-400" style={{ color: isDarkMode ? '#cbd5e1' : '#6b7280' }}>
                                          {grid.meaning}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>

                            {/* Micro tags */}
                            <div className={`flex flex-wrap items-center gap-1 pt-1.5 border-t ${
                              isDarkMode ? 'border-stone-850' : 'border-stone-200/60'
                            }`}>
                              <span className="text-[10px] text-stone-400 mr-2">吉星赋能标签：</span>
                              {name.labels.map((lb, i) => (
                                <span 
                                  key={i} 
                                  className={`text-[9.5px] px-2 py-0.5 rounded font-sans uppercase ${
                                    isDarkMode ? 'bg-stone-900 border border-stone-800 text-stone-300' : 'bg-stone-200/50 text-stone-700'
                                  }`}
                                >
                                  #{lb}
                                </span>
                              ))}
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          {/* Social Locking / Premium prompt section with highly beautiful metaphysics design */}
          {(!unlockedTiers.premium && !unlockedTiers.expert && sharingCount < 2) && (
            <div className={`rounded-3xl p-6 border-2 border-dashed flex flex-col items-center justify-center text-center space-y-4 ${
              isDarkMode 
                ? 'bg-stone-950/80 border-amber-500/30 text-stone-200 shadow-xl shadow-amber-950/10' 
                : 'bg-stone-50 border-red-700/30 parchment-bg'
            }`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${
                isDarkMode ? 'bg-amber-950/50 border-amber-500/30 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                <Crown className="w-6 h-6 animate-pulse" />
              </div>

              <div>
                <h3 className={`text-base font-bold font-calligraphy tracking-widest ${isDarkMode ? 'text-amber-250 text-amber-300' : 'text-stone-900'}`}>
                  点化更多生辰吉名与完全五格报告
                </h3>
                <p className="text-[11.5px] text-stone-400 font-sans mt-1.5 max-w-md leading-relaxed">
                  当前仅显示前 3 尊主选高分吉名方案。您可以一键分享此灵瑞之馆积累功德免费解锁，也可支付润金极速调阅其余名录以及三才全景报告。
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 w-full max-w-sm">
                <button
                  onClick={handleShareToUnlock}
                  className={`flex-1 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1 shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer ${
                    isDarkMode 
                      ? 'bg-emerald-900 hover:bg-emerald-800 text-emerald-100 border border-emerald-600/30' 
                      : 'bg-emerald-700 hover:bg-emerald-800 text-amber-50'
                  }`}
                  id="unlock-social-btn"
                >
                  <Share2 className="w-4 h-4" />
                  <span>分享网页积攒功德 (免费解锁)</span>
                </button>
                <button
                  onClick={() => onOpenCheckout('premium')}
                  className={`flex-1 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1 shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer ${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-stone-950 font-black' 
                      : 'bg-amber-605 bg-amber-600 hover:bg-amber-700 text-stone-50'
                  }`}
                  id="unlock-premium-btn"
                >
                  <Crown className="w-4 h-4 text-stone-950" />
                  <span>¥59 开启至尊方案</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Detailed Bazi interpretation */
        <div className="space-y-6">
          <div className={`border rounded-3xl p-6 space-y-6 shadow-xl ${
            isDarkMode ? "bg-stone-950/80 border-amber-500/10 text-stone-200" : "bg-stone-50 border-stone-200"
          }`}>
            
            {/* Element distribution */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-amber-500 animate-[spin_10s_linear_infinite]" />
                <h3 className={`text-sm font-bold font-calligraphy tracking-widest ${isDarkMode ? 'text-amber-250 text-amber-300 font-bold' : 'text-stone-850'}`}>
                  本命五行阴阳平衡数轴
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {bazi.wuxingDistribution.map((dist, idx) => {
                  const elColor = getElementColor(dist.element);
                  return (
                    <div 
                      key={idx} 
                      className={`border rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 ${elColor.bg} ${elColor.border} hover:scale-[1.02]`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between mb-1">
                          <span className="font-calligraphy font-extrabold text-2.5xl">{dist.element}</span>
                          <span className={`text-[9.5px] px-2 py-0.5 rounded font-bold font-sans ${
                            dist.status === '旺' 
                              ? isDarkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-800' 
                              : isDarkMode ? 'bg-stone-900 text-stone-400' : 'bg-white text-stone-500'
                          }`}>
                            {dist.status}
                          </span>
                        </div>
                        <span className="text-[10px] text-stone-400 block font-sans">自然能量：{dist.status}</span>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-mono font-black text-stone-100" style={{ color: isDarkMode ? '#fff' : '#1c1917' }}>{dist.count}</span>
                          <span className="text-[10px] text-stone-400 font-sans">颗({dist.percentage}%)</span>
                        </div>
                        {/* custom visual progress bar */}
                        <div className={`w-full h-1.5 rounded-full mt-2 overflow-hidden ${isDarkMode ? 'bg-stone-950' : 'bg-stone-200/65'}`}>
                          <div className={`h-full ${elColor.bar}`} style={{ width: `${dist.percentage}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Grid analysis */}
            <div className={`border-t pt-5 space-y-4 ${isDarkMode ? 'border-stone-850' : 'border-stone-200/80'}`}>
              <div className={`p-4 rounded-2xl border ${
                isDarkMode ? 'bg-amber-955/15 border-amber-500/15' : 'bg-amber-50/15 border-amber-900/10'
              }`}>
                <h4 className={`text-xs font-bold mb-1 flex items-center gap-1 ${isDarkMode ? 'text-amber-305 text-amber-305' : 'text-stone-850'}`}>
                  <TrendingUp className="w-4 h-4 text-amber-500" />
                  本命乾坤格局气势综合卦词
                </h4>
                <p className="text-xs leading-relaxed font-serif text-stone-300" style={{ color: isDarkMode ? '#cbd5e1' : '#4b5563' }}>
                  {bazi.strengthAnalysis.analysis}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Yong Shen info */}
                <div className={`border p-4 rounded-2xl shadow-xs ${
                  isDarkMode ? 'bg-stone-900/80 border-stone-800' : 'bg-white border-stone-200'
                }`}>
                  <span className="text-[9.5px] uppercase tracking-wider text-amber-500/90 font-bold block mb-1">
                    调侯补缺最喜用神格
                  </span>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="font-calligraphy font-extrabold text-3xl text-red-500 leading-none">
                      {bazi.yongShen.element}
                    </span>
                    <span className="text-xs text-stone-400 font-serif">（本原喜神）</span>
                  </div>
                  <p className="text-[11.5px] text-stone-400 leading-relaxed font-serif">
                    {bazi.yongShen.reason}
                  </p>
                </div>

                {/* Practical tips */}
                <div className={`border p-4 rounded-2xl shadow-xs ${
                  isDarkMode ? 'bg-stone-900/80 border-stone-800' : 'bg-white border-stone-200'
                }`}>
                  <span className="text-[9.5px] uppercase tracking-wider text-amber-500/90 font-semibold block mb-1">
                    日常哺育与天格趋利
                  </span>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-xs font-bold text-stone-300 font-serif">日常环境布局方案建议</span>
                  </div>
                  <p className="text-[11.5px] text-stone-400 leading-relaxed font-serif">
                    {bazi.yongShen.suggestions}
                  </p>
                </div>
              </div>
            </div>

            {/* Custom Banner report unlock */}
            {!unlockedTiers.basic && (
              <div className={`p-5 border border-dashed rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 ${
                isDarkMode ? 'bg-stone-900/40 border-amber-550/20' : 'bg-stone-100 border-stone-300'
              }`}>
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-stone-200" style={{ color: isDarkMode ? '#e2e8f0' : '#1c1917' }}>四柱大运神变推排大元报告已封锁</h5>
                    <p className="text-[10.5px] text-stone-400 font-sans mt-0.5 leading-relaxed">
                      当前仅显示基础五行统计。若要解锁紫微大运天干流年图、财源、学业与神煞福星具体细节，可升级完整命盘。
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onOpenCheckout('basic')}
                  className={`py-2 px-5 rounded-xl font-bold font-sans text-xs shrink-0 hover:scale-102 transition-colors cursor-pointer ${
                    isDarkMode 
                      ? 'bg-amber-500 hover:bg-amber-600 text-stone-950 font-black' 
                      : 'bg-stone-900 hover:bg-stone-800 text-stone-50'
                  }`}
                  id="unlock-bazi-report"
                >
                  解锁完整命盘 (¥19.9)
                </button>
              </div>
            )}

            {unlockedTiers.basic && (
              <div className="p-4 bg-emerald-950/20 border border-emerald-800/30 text-emerald-300 rounded-2xl flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
                <span>
                  <strong>乾元初享！</strong> 您已圆满解锁「生辰四柱详解与名学流年」报告。
                </span>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Corporate custom banner (PRD: 定制服务客单 ¥199) */}
      <div className={`rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-2xl ${
        isDarkMode 
          ? 'bg-gradient-to-r from-stone-950 via-neutral-900 to-stone-950 border border-amber-500/20' 
          : 'bg-stone-900 text-stone-50'
      }`} id="expert-banner-section">
        {/* Background decorative watermark */}
        <div className={`absolute right-0 bottom-0 text-[180px] font-calligraphy select-none pointer-events-none transform translate-x-20 translate-y-20 ${
          isDarkMode ? 'text-amber-500/5' : 'text-stone-800/40'
        }`}>
          福
        </div>

        <div className="space-y-2 max-w-lg z-10 relative">
          <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-amber-500/90 font-bold font-sans">
            <Crown className="w-3.5 h-3.5" />
            <span>EXPERT MANUAL DESIGN</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold font-calligraphy text-stone-100 tracking-widest">
            国学易经名师「人工精推+AI」宗支辈字定制方案
          </h3>
          <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
            如果宝宝有家传谱系字辈约束（例如第二字必须是某个字），或希望有行业资深周易名学学者一对一考证字形、排除冷僻谐音与二次调校，大师正襟为您批书起名。24小时内极速交付完整纸质复用报告。
          </p>
        </div>

        <button
          onClick={() => onOpenCheckout('expert')}
          className="bg-amber-500 hover:bg-amber-600 text-stone-950 py-3.5 px-6 rounded-2xl font-extrabold text-xs shrink-0 hover:scale-103 active:scale-99 transition-all shadow-lg shadow-amber-400/20 cursor-pointer z-10 font-bold"
          id="unlock-expert-consultation"
        >
          定购大师人工亲授姓名 (¥199)
        </button>
      </div>

    </div>
  );
}
