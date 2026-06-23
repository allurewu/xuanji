import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Wand2, Compass, Heart, Compass as Bagua } from 'lucide-react';
import { motion } from 'motion/react';
import { UserInfo } from '../types';

interface InputFormProps {
  onSubmit: (info: UserInfo) => void;
  isLoading: boolean;
  isDarkMode?: boolean;
}

export default function InputForm({ onSubmit, isLoading, isDarkMode = true }: InputFormProps) {
  const [surname, setSurname] = useState('');
  const [gender, setGender] = useState<'boy' | 'girl' | 'unisex'>('boy');
  const [birthDate, setBirthDate] = useState('2026-06-23');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [style, setStyle] = useState<'classical' | 'modern' | 'poetic' | 'intellectual'>('classical');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surname.trim()) return;
    onSubmit({
      surname: surname.trim(),
      gender,
      birthDate,
      birthTime: birthTime || undefined,
      birthPlace: birthPlace || undefined,
      style,
    });
  };

  const styleOptions = [
    { id: 'classical', label: '古风诗意', desc: '源自《诗经》《楚辞》，儒雅高贵', icon: '📖' },
    { id: 'poetic', label: '唐风宋韵', desc: '唐诗名篇与宋词佳句，诗意澎湃', icon: '吟' },
    { id: 'intellectual', label: '清雅书香', desc: '文质彬彬，温文潇洒，富于智慧书卷气', icon: '笔' },
    { id: 'modern', label: '现代时尚', desc: '音律朗朗上口，契合新时代简约大气感', icon: '✨' },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className={`w-full max-w-2xl border-2 rounded-3xl shadow-2xl overflow-hidden font-serif relative transition-colors duration-500 ${
        isDarkMode 
          ? "bg-stone-950/90 border-amber-500/30 text-stone-200" 
          : "bg-stone-50 border-amber-200/55 text-stone-900 parchment-bg"
      }`}
      id="baby-infomation-input-form"
    >
      {/* Visual Header Stamp/Decoration */}
      <div className="absolute top-4 right-4 text-center select-none opacity-80 pointer-events-none z-10">
        <div className={`${
          isDarkMode ? 'china-stamp-dark' : 'china-stamp'
        } text-[10px] w-6 py-2 tracking-widest leading-none rounded shadow-md font-bold`}>
          起名开运
        </div>
      </div>

      {/* Decorative celestial background watermark for metaphysics vibe */}
      {isDarkMode && (
        <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full border-2 border-dashed border-amber-500/5 opacity-10 animate-[spin_60s_linear_infinite] pointer-events-none flex items-center justify-center">
          <Bagua className="w-24 h-24 text-amber-500/10" />
        </div>
      )}

      <div className="p-6 md:p-8 relative z-10">
        <div className="text-center mb-8">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold mb-3 ${
            isDarkMode 
              ? 'bg-amber-950/40 border-amber-500/20 text-amber-200' 
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`} id="badge-traditional">
            <Compass className={`w-3.5 h-3.5 ${isDarkMode ? 'text-amber-400' : 'text-amber-700'} font-bold animate-[spin_10s_linear_infinite]`} />
            <span>太虚玄推 · 紫微命盘精密测算</span>
          </div>
          
          <h2 className={`text-2.5xl md:text-3.5xl font-calligraphy font-black tracking-widest ${
            isDarkMode ? 'vintage-gold-text filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-stone-900'
          }`}>
            智能 AI 起名司
          </h2>
          <p className={`text-xs mt-2 max-w-md mx-auto font-sans leading-relaxed ${
            isDarkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            输入新生儿出生命盘时刻，借助天星排沙、康熙五格法度、喜用神补益与诗经唐宋古籍，点化富贵安康。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Surname Input */}
            <div className="space-y-2">
              <label className={`block text-xs font-bold flex items-center gap-1.5 ${
                isDarkMode ? 'text-amber-300' : 'text-stone-800'
              }`} htmlFor="surname">
                <span className="text-red-600 font-bold">*</span> 婴儿尊姓
              </label>
              <input
                id="surname"
                type="text"
                required
                maxLength={2}
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                placeholder="请输入宝宝姓氏（如：李、王）"
                className={`w-full font-serif rounded-xl px-4 py-3 text-sm shadow-inner transition-all duration-300 focus:outline-none focus:ring-1 ${
                  isDarkMode 
                    ? 'bg-stone-900/80 border-stone-800 text-stone-100 placeholder:text-stone-600 focus:ring-amber-500 focus:border-amber-500' 
                    : 'border-stone-300 bg-white text-stone-900 focus:ring-amber-500 focus:border-amber-600'
                }`}
              />
              <span className={`text-[10px] font-sans block ${isDarkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                支持单姓、复姓，不超过两位汉字
              </span>
            </div>

            {/* Gender Selection */}
            <div className="space-y-2" id="gender-group">
              <label className={`block text-xs font-bold flex items-center gap-1.5 ${
                isDarkMode ? 'text-amber-300' : 'text-stone-800'
              }`}>
                <span className="text-red-600 font-bold">*</span> 宝宝乾坤（性别）
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['boy', 'girl', 'unisex'] as const).map((g) => {
                  const labels = { boy: '乾小乾（男）', girl: '坤小坤（女）', unisex: '无极（通用）' };
                  const colorMapActive = isDarkMode ? {
                    boy: 'border-amber-500 bg-amber-950/60 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]',
                    girl: 'border-red-500 bg-red-955/60 text-red-300 shadow-[0_0_10px_rgba(239,68,68,0.2)]',
                    unisex: 'border-emerald-500 bg-emerald-955/60 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                  } : {
                    boy: 'border-amber-600 bg-amber-50/70 text-amber-900 font-bold',
                    girl: 'border-red-600 bg-red-50/70 text-red-900 font-bold',
                    unisex: 'border-emerald-600 bg-emerald-50/70 text-emerald-900 font-bold font-bold'
                  };
                  
                  const active = gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-3 rounded-xl text-[11px] font-sans font-bold cursor-pointer border text-center transition-all duration-300 ${
                        active 
                          ? colorMapActive[g] 
                          : isDarkMode 
                            ? 'border-stone-800 bg-stone-900/40 text-stone-400 hover:bg-stone-900/80 hover:text-stone-200'
                            : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-600'
                      }`}
                      id={`gender-btn-${g}`}
                    >
                      {labels[g]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="datetime-fields">
            {/* Birth Date Picker */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold flex items-center gap-1.5 ${
                isDarkMode ? 'text-amber-300' : 'text-stone-800'
              }`} htmlFor="birth-date">
                <span className="text-red-600 font-bold">*</span> 出生日期（阳历公历）
              </label>
              <div className="relative">
                <Calendar className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
                  isDarkMode ? 'text-amber-400/60' : 'text-stone-400'
                }`} />
                <input
                  id="birth-date"
                  type="date"
                  required
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className={`w-full font-serif rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all shadow-inner ${
                    isDarkMode 
                      ? 'bg-stone-900/80 border-stone-800 text-stone-100 focus:border-amber-500' 
                      : 'border-stone-300 bg-white text-stone-900 focus:border-amber-600'
                  }`}
                />
              </div>
              <span className={`text-[10px] font-sans block ${isDarkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                阳历生日，排星系统将全自动转换为对应天干地支四柱
              </span>
            </div>

            {/* Birth Time Picker */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold flex items-center gap-1.5 ${
                isDarkMode ? 'text-amber-300' : 'text-stone-800'
              }`} htmlFor="birth-time">
                出生时辰（准确时柱）
              </label>
              <div className="relative">
                <Clock className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
                  isDarkMode ? 'text-amber-400/60' : 'text-stone-400'
                }`} />
                <input
                  id="birth-time"
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className={`w-full font-serif rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all shadow-inner ${
                    isDarkMode 
                      ? 'bg-stone-900/80 border-stone-800 text-stone-100 focus:border-amber-500' 
                      : 'border-stone-300 bg-white text-stone-900 focus:border-amber-600'
                  }`}
                />
              </div>
              <span className={`text-[10px] font-sans block ${isDarkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                精确时辰更利于精确校准四柱时干（不填默认子时测算）
              </span>
            </div>
          </div>

          {/* Birth Place Box */}
          <div className="space-y-2">
            <label className={`block text-sm font-semibold flex items-center gap-1.5 ${
              isDarkMode ? 'text-amber-300' : 'text-stone-800'
            }`} htmlFor="birth-place">
              诞生地域（真太阳时差校正）
            </label>
            <div className="relative">
              <MapPin className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
                isDarkMode ? 'text-amber-400/60' : 'text-stone-400'
              }`} />
              <input
                id="birth-place"
                type="text"
                value={birthPlace}
                onChange={(e) => setBirthPlace(e.target.value)}
                placeholder="请输入出生省市或城市（如：北京、四川成都）"
                className={`w-full font-serif rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all shadow-inner ${
                  isDarkMode 
                    ? 'bg-stone-900/80 border-stone-800 text-stone-100 placeholder:text-stone-600 focus:border-amber-500' 
                    : 'border-stone-300 bg-white text-stone-900 placeholder:text-stone-400 focus:border-amber-600'
                }`}
              />
            </div>
          </div>

          {/* Style Preference */}
          <div className="space-y-3">
            <label className={`block text-xs font-bold flex items-center gap-1 ${
              isDarkMode ? 'text-amber-300' : 'text-stone-850'
            }`}>
              名字国学风格 Preference
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {styleOptions.map((opt) => {
                const active = style === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStyle(opt.id)}
                    className={`flex items-start gap-3.5 p-3.5 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                      active
                        ? isDarkMode
                          ? 'border-amber-500 bg-amber-950/40 text-amber-100 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                          : 'border-amber-700 bg-amber-50/50 shadow-sm text-stone-900'
                        : isDarkMode
                          ? 'border-stone-900 bg-stone-900/30 hover:bg-stone-900/60 text-stone-400'
                          : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-600'
                    }`}
                    id={`style-btn-${opt.id}`}
                  >
                    <span className={`text-xl p-2 rounded-lg shrink-0 select-none block ${
                      isDarkMode ? 'bg-stone-950 border border-stone-800' : 'bg-stone-100'
                    }`}>
                      {opt.icon}
                    </span>
                    <div>
                      <div className={`text-xs font-bold flex items-center gap-1 ${
                        active 
                          ? isDarkMode ? 'text-amber-300' : 'text-stone-900' 
                          : isDarkMode ? 'text-stone-300' : 'text-stone-800'
                      }`}>
                        {opt.label}
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />}
                      </div>
                      <p className={`text-[10px] font-sans mt-1 leading-relaxed ${
                        isDarkMode ? 'text-stone-550' : 'text-stone-500'
                      }`}>
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !surname}
            className={`w-full py-4.5 rounded-2xl font-bold flex items-center justify-center gap-2 text-[15px] select-none active:scale-[0.99] transition-all duration-300 cursor-pointer mt-8 shadow-xl ${
              isDarkMode 
                ? 'bg-gradient-to-r from-amber-600 via-amber-700 to-red-800 hover:from-amber-500 hover:via-amber-600 hover:to-red-700 text-stone-50 shadow-amber-950/40' 
                : 'bg-red-700 hover:bg-red-850 text-amber-50 shadow-red-900/10'
            }`}
            id="start-naming-button"
          >
            {isLoading ? (
              <>
                <div className={`w-5 h-5 border-2 rounded-full animate-spin ${
                  isDarkMode ? 'border-amber-200 border-t-amber-800' : 'border-amber-200 border-t-red-700'
                }`} />
                <span className="font-calligraphy tracking-widest">开启乾坤星盘，起运推衍中...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span className="font-calligraphy tracking-widest font-extrabold">排盘测字 · 解锁高吉起名册</span>
              </>
            )}
          </button>
        </form>

        <div className={`mt-6 flex justify-center items-center gap-2 font-sans text-[10px] ${
          isDarkMode ? 'text-stone-550' : 'text-stone-400'
        }`}>
          <Heart className={`w-3.5 h-3.5 shrink-0 ${isDarkMode ? 'text-amber-500/20 fill-amber-500/10' : 'text-stone-300 fill-stone-300'}`} />
          <span>五格、八字、三才、神煞四大传统理论深度结合，避雷生僻谐音</span>
        </div>
      </div>
    </motion.div>
  );
}
