import React, { useState } from 'react';
import { 
  Compass, Layout, Crown, Bookmark, BookOpen, Star, Sparkles, Check, 
  HelpCircle, ChevronRight, MessageSquare, AlertCircle, Calendar, ShieldCheck, Heart 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NavModule, ModuleStatus } from '../types';

interface SidebarProps {
  currentModuleId: string;
  onSelectModule: (id: string) => void;
  favoritesCount: number;
  onClearFavorites?: () => void;
  isDarkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  currentModuleId,
  onSelectModule,
  favoritesCount,
  isDarkMode,
  isOpen,
  onClose
}: SidebarProps) {
  // Pre-signup state for unreleased modules
  const [signedUpModules, setSignedUpModules] = useState<string[]>([]);
  const [showPreRegSuccess, setShowPreRegSuccess] = useState<string | null>(null);

  // All premium & traditional metaphysics modules list (The Ecosystem Map)
  const modules: NavModule[] = [
    // Destiny Destiny category
    {
      id: 'baby-naming',
      name: '宝宝生辰起名',
      icon: '🧠',
      status: 'active',
      category: 'destiny',
      categoryLabel: '命理系统扩展类',
      description: '五行生辰八字 · 诗经楚辞唐宋诗意 · 康熙笔画精算'
    },
    {
      id: 'bazi-details',
      name: '八字命盘详批',
      icon: '📊',
      status: 'coming_soon',
      category: 'destiny',
      categoryLabel: '命理系统扩展类',
      description: '四柱大运流年精密神变，详解一生富贵福运'
    },
    {
      id: 'annual-fortune',
      name: '丙午流年运势',
      icon: '🧭',
      status: 'beta',
      category: 'destiny',
      categoryLabel: '命理系统扩展类',
      description: '流月起伏运盘，洞悉先兆，趋吉避凶利行事'
    },
    {
      id: 'marriage-match',
      name: '三世姻缘合婚',
      icon: '💍',
      status: 'coming_soon',
      category: 'destiny',
      categoryLabel: '命理系统扩展类',
      description: '阴阳合一，测配夫妻两仪八字，点化恩爱白首'
    },
    {
      id: 'adult-rename',
      name: '成人改名开运',
      icon: '✍️',
      status: 'coming_soon',
      category: 'destiny',
      categoryLabel: '命理系统扩展类',
      description: '后天补壁，改邪化吉，重塑工作财运新名盘'
    },
    // Business category
    {
      id: 'company-naming',
      name: '公司纳财起名',
      icon: '🏢',
      status: 'coming_soon',
      category: 'business',
      categoryLabel: '商业命理命名类',
      description: '迎聚天官客盘，五格财气字理，护佑基业长青'
    },
    {
      id: 'brand-naming',
      name: '品牌声浪命名',
      icon: '🏷️',
      status: 'coming_soon',
      category: 'business',
      categoryLabel: '商业命理命名类',
      description: '易读谐音排查，弘博雅致，商业传播美学名度'
    },
    {
      id: 'shop-naming',
      name: '店铺祥和商号',
      icon: '🏮',
      status: 'coming_soon',
      category: 'business',
      categoryLabel: '商业命理命名类',
      description: '纳财纳贵卦气，实体招徕客流，助运繁荣兴盛'
    },
    // Metaphysics templates
    {
      id: 'fengshui-analysis',
      name: '阳宅风水九宫',
      icon: '🏠',
      status: 'coming_soon',
      category: 'metaphysics',
      categoryLabel: '玄学实用工具类',
      description: '九宫飞星，宅命相合，测定气口安吉方位'
    },
    {
      id: 'auspicious-day',
      name: '万年吉宜择日',
      icon: '📅',
      status: 'coming_soon',
      category: 'metaphysics',
      categoryLabel: '玄学实用工具类',
      description: '神煞岁时值日，红白造葬开业吉日，避冲守福'
    },
    {
      id: 'luck-remedy',
      name: '五行改运福气',
      icon: '💮',
      status: 'coming_soon',
      category: 'metaphysics',
      categoryLabel: '玄学实用工具类',
      description: '生辰五行喜忌专属开运色彩、饰物、朝向指南'
    },
    // AI section
    {
      id: 'ai-dream',
      name: 'AI 万象解梦',
      icon: '💤',
      status: 'beta',
      category: 'ai',
      categoryLabel: 'AI 万物通灵类',
      description: '解构潜意识之梦，融合东方周公与西方神秘神智学'
    },
    {
      id: 'ai-consultant',
      name: 'AI 太易占问',
      icon: '🧙',
      status: 'coming_soon',
      category: 'ai',
      categoryLabel: 'AI 万物通灵类',
      description: '太衍演数卜卦，大师大语言模型交互点拨当下迷障'
    }
  ];

  const categories = [
    { id: 'destiny', label: '🧭 命理神数系统' },
    { id: 'business', label: '🏢 商业吉祥命名' },
    { id: 'metaphysics', label: '☯️ 传统气运工具' },
    { id: 'ai', label: '🔮 大语言神数交互' }
  ];

  const handleModuleClick = (mod: NavModule) => {
    if (mod.status === 'active') {
      onSelectModule(mod.id);
      onClose(); // close mobile side menu on selection
    } else {
      // Trigger mystical pre-registration modal or notification badge!
      if (signedUpModules.includes(mod.id)) {
        alert(`📜 施主莫急，您在《天罡功德部》中对【${mod.name}】的预约名签已由灵兽记录。开门之时必有吉兆传音！`);
      } else {
        setShowPreRegSuccess(mod.id);
        setSignedUpModules(prev => [...prev, mod.id]);
      }
    }
  };

  const getStatusBadge = (status: ModuleStatus) => {
    switch (status) {
      case 'active':
        return (
          <span className={`text-[9px] font-sans font-bold px-1.5 py-0.2 rounded shrink-0 ${
            isDarkMode 
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            正在运行
          </span>
        );
      case 'beta':
        return (
          <span className="text-[9px] font-sans font-bold px-1.5 py-0.2 rounded shrink-0 bg-purple-500/25 text-purple-300 border border-purple-500/30 animate-pulse">
            BETA 试用
          </span>
        );
      case 'coming_soon':
      default:
        return (
          <span className="text-[9px] font-sans font-medium px-1.5 py-0.2 rounded shrink-0 bg-stone-850 text-stone-500 border border-stone-800/80">
            即将上线
          </span>
        );
    }
  };

  const currentModule = modules.find(m => m.id === currentModuleId) || modules[0];

  return (
    <>
      {/* Mystical Pre-signup interactive banner success modal */}
      <AnimatePresence>
        {showPreRegSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className={`w-full max-w-sm p-6 rounded-3xl border-2 text-center relative overflow-hidden font-serif ${
                isDarkMode 
                  ? 'bg-stone-950 border-amber-500/30 text-stone-205' 
                  : 'bg-white border-amber-600/40 text-stone-900 parchment-bg'
              }`}
            >
              {/* Visual elements */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-amber-505 to-transparent" />
              
              <div className={`w-14 h-14 rounded-full mx-auto my-3 flex items-center justify-center border-2 ${
                isDarkMode 
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-305' 
                  : 'bg-amber-50 border-amber-600/35 text-amber-900'
              }`}>
                <Crown className="w-7 h-7" />
              </div>

              <h4 className="text-lg font-calligraphy font-extrabold tracking-widest text-amber-500 mb-2">
                ☯️ 天罡功德册已录记
              </h4>
              
              <div className={`p-4 rounded-xl text-left text-[11.5px] leading-relaxed mb-4 border ${
                isDarkMode ? 'bg-stone-900 border-stone-850 text-stone-300' : 'bg-stone-100/80 border-stone-200 text-stone-700'
              }`}>
                <p className="font-sans block mb-1.5 text-center font-bold text-amber-400">登载详情</p>
                <p><strong>签位功能：</strong>{modules.find(m => m.id === showPreRegSuccess)?.name}</p>
                <p className="mt-1">
                  <strong>神医批注：</strong> 此仙术法阵正处于天罡乾坤仪校准中。施主虔诚预约，元神已被列入首批登仙准入名册。岁星交泰，天门大开，届时赠施主“乾元运亨”避障护体，万事顺意。
                </p>
              </div>

              <p className="text-[10px] text-stone-400 mb-5 font-sans">
                施主累计第 <span className="text-amber-500 font-bold">{Math.floor(Math.random() * 850) + 1205}</span> 位功德预约信众
              </p>

              <button
                onClick={() => setShowPreRegSuccess(null)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans cursor-pointer active:scale-98 transition-all ${
                  isDarkMode 
                    ? 'bg-amber-500 hover:bg-amber-600 text-stone-950 font-black' 
                    : 'bg-red-700 hover:bg-red-800 text-amber-50'
                }`}
              >
                躬身合谢 · 闭馆福缘
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual sidebar sidebar */}
      <aside className={`w-64 flex flex-col shrink-0 h-screen sticky top-0 transition-all duration-500 border-r overflow-y-auto ${
        isDarkMode 
          ? 'bg-stone-950 border-amber-500/10 text-stone-300 shadow-[2px_0_30px_rgba(0,0,0,0.4)]' 
          : 'bg-stone-50 border-stone-200 text-stone-850 parchment-bg'
      } ${
        isOpen ? 'fixed left-0 z-40 block w-64' : 'hidden md:flex'
      }`} id="nav-structure">
        
        {/* Module Header Brand */}
        <div className={`p-5 border-b pb-4.5 flex flex-col gap-2 relative ${
          isDarkMode ? 'border-amber-500/10 bg-stone-950' : 'border-stone-200'
        }`}>
          {/* Decorative stamp on the brand header */}
          <div className="absolute top-4 right-4 animate-pulse select-none pointer-events-none">
            <span className={`text-[8px] border font-sans font-black uppercase px-1 rounded ${
              isDarkMode ? 'border-amber-500/20 text-amber-400' : 'border-red-400 text-red-500'
            }`}>
              AI 玄
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-amber-50 shadow ${
              isDarkMode ? 'bg-amber-605' : 'bg-red-700'
            }`}>
              <span className="font-calligraphy text-lg font-bold">玄</span>
            </div>
            <div>
              <h2 className={`font-calligraphy font-extrabold text-base tracking-widest ${
                isDarkMode ? 'vintage-gold-text' : 'text-stone-900'
              }`}>
                AI 玄学星盘
              </h2>
              <p className="text-[9.5px] text-stone-400 font-sans tracking-wide leading-none mt-1">智慧太虚产品生态系统</p>
            </div>
          </div>

          {/* Current active module context info indicator card */}
          <div className={`mt-3 p-2.5 rounded-xl border flex items-center gap-2.5 ${
            isDarkMode 
              ? 'bg-stone-900 border-amber-500/10 text-stone-300' 
              : 'bg-white border-stone-200 text-stone-800'
          }`}>
            <span className="text-lg shrink-0">{currentModule.icon}</span>
            <div className="min-w-0">
              <span className="text-[10px] text-stone-400 font-sans block leading-none">正在参详模块</span>
              <span className={`text-[11.5px] font-bold font-serif whitespace-nowrap overflow-hidden text-ellipsis block mt-0.5 ${
                isDarkMode ? 'text-amber-300' : 'text-stone-950'
              }`}>
                {currentModule.name}
              </span>
            </div>
          </div>
        </div>

        {/* Categories of Metaphysics Ecosystem */}
        <div className="flex-1 px-3 py-4 space-y-6">
          {categories.map((cat) => {
            const catMods = modules.filter(m => m.category === cat.id);
            return (
              <div key={cat.id} className="space-y-1.5" id={`category-block-${cat.id}`}>
                <h3 className={`text-[10px] font-bold font-sans tracking-widest pl-2 mb-2 ${
                  isDarkMode ? 'text-stone-500' : 'text-stone-450 text-stone-400'
                }`}>
                  {cat.label}
                </h3>
                
                <div className="space-y-1">
                  {catMods.map((mod) => {
                    const active = mod.id === currentModuleId;
                    const preSigned = signedUpModules.includes(mod.id);
                    
                    return (
                      <button
                        key={mod.id}
                        onClick={() => handleModuleClick(mod)}
                        className={`w-full group rounded-xl p-2.5 flex items-start gap-3 border text-left cursor-pointer transition-all duration-300 ${
                          active
                            ? isDarkMode
                              ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                              : 'border-amber-600 bg-amber-50/70 text-stone-950'
                            : mod.status === 'coming_soon'
                              ? isDarkMode
                                ? 'border-transparent bg-transparent text-stone-550 hover:bg-stone-900/20'
                                : 'border-transparent bg-transparent text-stone-400 hover:bg-stone-100/50'
                              : isDarkMode
                                ? 'border-transparent bg-transparent text-stone-400 hover:bg-stone-900/40 hover:text-stone-200'
                                : 'border-transparent bg-transparent text-stone-605 hover:bg-stone-100 text-stone-700'
                        }`}
                        id={`sidemenu-item-${mod.id}`}
                      >
                        {/* Module Icon Stamp */}
                        <div className={`w-7.5 h-7.5 rounded-lg border text-sm flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? isDarkMode ? 'bg-amber-950 border-amber-500/30 text-amber-300' : 'bg-white border-amber-300 text-amber-900'
                            : mod.status === 'coming_soon'
                              ? isDarkMode ? 'bg-stone-900/40 border-stone-900 text-stone-550' : 'bg-stone-100 border-stone-200 text-stone-300'
                              : isDarkMode ? 'bg-stone-900 border-stone-850 text-stone-450 hover:border-stone-800' : 'bg-stone-100 border-stone-200 text-stone-600'
                        }`}>
                          {mod.icon}
                        </div>

                        {/* Title text and badging details */}
                        <div className="flex-1 min-w-0 pr-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-[11.5px] font-sans font-bold truncate block ${
                              active 
                                ? 'text-amber-500' 
                                : mod.status === 'coming_soon' ? 'text-stone-450 font-normal' : 'text-stone-300'
                            }`} style={{ color: active ? (isDarkMode ? '#fbbf24' : '#1c1917') : undefined }}>
                              {mod.name}
                            </span>
                            {getStatusBadge(mod.status)}
                          </div>
                          
                          <p className={`text-[9px] font-sans truncate mt-0.5 leading-tight ${
                            active 
                              ? isDarkMode ? 'text-stone-400' : 'text-stone-550'
                              : isDarkMode ? 'text-stone-550' : 'text-stone-400'
                          }`}>
                            {mod.description}
                          </p>

                          {/* Pre-signed status badge */}
                          {preSigned && (
                            <span className="inline-flex items-center gap-0.5 text-[8.5px] text-emerald-500 tracking-wide font-medium mt-1">
                              <Check className="w-2.5 h-2.5" /> 已录入功德册
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar Footer Info System */}
        <div className={`p-4 border-t space-y-4 ${
          isDarkMode ? 'border-amber-500/10 bg-stone-950/90' : 'border-stone-200 bg-stone-100/50'
        }`}>
          {/* Favorite stats preview widget */}
          <div className={`p-2.5 rounded-xl border flex items-center justify-between text-[11px] ${
            isDarkMode 
              ? 'bg-stone-900 border-stone-850/80 text-stone-300' 
              : 'bg-white border-stone-200 text-stone-700'
          }`}>
            <div className="flex items-center gap-1.5 font-sans">
              <Bookmark className="w-3.5 h-3.5 text-red-500 shrink-0 fill-red-500/20" />
              <span>备选吉名名册</span>
            </div>
            <span className={`px-2 py-0.5 text-[10px] font-semibold font-mono rounded-full ${
              favoritesCount > 0
                ? 'bg-red-500 text-white font-bold animate-pulse'
                : 'bg-stone-850 text-stone-500'
            }`}>
              {favoritesCount} / 3 Selected
            </span>
          </div>

          <div className="space-y-1 text-center">
            <div className="flex justify-center items-center gap-1.5 text-[9px] text-stone-500">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500/50" />
              <span>正源三命汇古气护生</span>
            </div>
            <p className="text-[8px] text-stone-500 block leading-tight font-sans">
              天元重合 · 2026 丙午马年起运馆
            </p>
          </div>
        </div>
      </aside>

      {/* Screen Backdrop cover when mobile sidebar drawer isOpen */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/55 backdrop-blur-xs md:hidden"
        />
      )}
    </>
  );
}
