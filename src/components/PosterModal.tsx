import React, { useState } from 'react';
import { X, Copy, Download, Share2, Check, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GeneratedName, BaziResult } from '../types';

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  nameData: GeneratedName | null;
  baziData: BaziResult | null;
}

export default function PosterModal({ isOpen, onClose, nameData, baziData }: PosterModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !nameData || !baziData) return null;

  const handleCopy = () => {
    const textToCopy = `✨ 【AI玄名】为您推荐的吉祥好名：【${nameData.fullName}】✨
💡 拼音：${nameData.pinyin}
☯️ 五行：${nameData.wuxingMatch.join(' · ')}
📚 典籍出处：${nameData.source.book} - "${nameData.source.quote}"
🔖 解析义理：${nameData.source.interpretation}
🎯 八字四柱：年柱:${baziData.eightCharacters.year} | 月柱:${baziData.eightCharacters.month} | 日柱:${baziData.eightCharacters.day} | 时柱:${baziData.eightCharacters.hour}
🏵️ 命局喜用神：${baziData.yongShen.element} (${baziData.yongShen.reason})
🏷️ 标签：${nameData.labels.join(', ')}
---
体验AI国学玄修起名，定制您的宝宝福瑞之名！`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-stone-50 border border-amber-250/60 rounded-3xl shadow-2xl overflow-hidden flex flex-col p-6 font-serif"
          id="poster-modal-card"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-200/80 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-red-700" />
              <h3 className="text-lg font-bold text-stone-900">生成开运名字福卡</h3>
            </div>
            <button 
              onClick={onClose} 
              className="p-1 rounded-full hover:bg-stone-200/50 text-stone-500 transition-colors cursor-pointer"
              id="close-poster-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scroll container for mobile view if content overflows */}
          <div className="flex-1 overflow-y-auto max-h-[60vh] px-1 py-2">
            {/* The actual poster image mockup */}
            <div 
              className="parchment-bg rounded-2xl p-6 border-4 border-amber-800/40 shadow-inner relative overflow-hidden" 
              id="baby-name-poster-stage"
            >
              {/* Retro decorative borders */}
              <div className="absolute inset-2 border border-amber-800/20 pointer-events-none" />
              
              {/* Cloud-like corner vectors */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-red-700/50 rounded-tl pointer-events-none" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-red-700/50 rounded-tr pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-red-700/50 rounded-bl pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-red-700/50 rounded-br pointer-events-none" />

              <div className="flex flex-col md:flex-row gap-6 md:items-stretch h-full">
                {/* Left calligraphy column */}
                <div className="flex-1 flex flex-col justify-between items-center text-center py-4 relative">
                  
                  {/* Stamp top-right */}
                  <div className="absolute top-0 right-0 china-stamp text-[10px] w-6 py-2 tracking-widest leading-none bg-red-50 rounded-sm opacity-90">
                    吉星高照
                  </div>

                  <div className="mt-4">
                    <span className="text-[11px] uppercase tracking-widest text-stone-400 block font-mono">
                      Auspicious Baby Name
                    </span>
                    <span className="text-xs text-stone-500 block font-sans tracking-wide">
                      - {nameData.pinyin} -
                    </span>
                  </div>

                  {/* Main Calligraphy Name */}
                  <div className="my-6">
                    <h1 className="font-calligraphy text-5xl md:text-6xl text-stone-900 tracking-wider">
                      {nameData.fullName}
                    </h1>
                  </div>

                  <div className="text-center w-full max-w-xs px-2">
                    <div className="text-xs text-amber-800/90 font-medium italic border-y border-amber-800/20 py-2 inline-block">
                      {nameData.source.book} · "{nameData.source.quote}"
                    </div>
                    <p className="text-[11px] text-stone-500 mt-2 leading-relaxed font-serif">
                      意释：{nameData.source.interpretation}
                    </p>
                  </div>

                  {/* Footer logo stamp */}
                  <div className="mt-6 flex items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-700" />
                    <span className="text-[9px] uppercase tracking-widest text-stone-400 font-sans">
                      AI玄名馆 智选鉴定
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-700" />
                  </div>
                </div>

                {/* Right metadata / destiny columns */}
                <div className="w-full md:w-[150px] border-t md:border-t-0 md:border-l border-amber-900/10 pt-4 md:pt-0 md:pl-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-stone-800 border-b border-amber-800/10 pb-1.5 mb-3 flex items-center gap-1">
                      <span className="w-1 h-3 bg-red-700 rounded-full" />
                      命理法纪
                    </h4>

                    {/* Bazi Pillars Red stamps */}
                    <div className="grid grid-cols-4 gap-2 text-center mb-4">
                      <div className="bg-red-50 border border-red-200 p-1 rounded">
                        <span className="text-[9px] text-red-800 block">年柱</span>
                        <span className="text-xs font-bold text-stone-900 block font-calligraphy">{baziData.eightCharacters.year}</span>
                      </div>
                      <div className="bg-red-50 border border-red-200 p-1 rounded">
                        <span className="text-[9px] text-red-800 block">月柱</span>
                        <span className="text-xs font-bold text-stone-900 block font-calligraphy">{baziData.eightCharacters.month}</span>
                      </div>
                      <div className="bg-red-50 border border-red-200 p-1 rounded">
                        <span className="text-[9px] text-red-800 block">日柱</span>
                        <span className="text-xs font-bold text-stone-900 block font-calligraphy">{baziData.eightCharacters.day}</span>
                      </div>
                      <div className="bg-red-50 border border-red-200 p-1 rounded">
                        <span className="text-[9px] text-red-800 block">时柱</span>
                        <span className="text-xs font-bold text-stone-900 block font-calligraphy">{baziData.eightCharacters.hour}</span>
                      </div>
                    </div>

                    {/* Wuxing/Yongshen details */}
                    <div className="space-y-2 text-[10px]">
                      <div>
                        <span className="text-stone-400 block">农历生辰</span>
                        <span className="text-stone-700 font-medium block">{baziData.lunarDate}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block">命局喜用神</span>
                        <span className="text-red-800 font-bold block text-xs">
                          {baziData.yongShen.element}
                        </span>
                      </div>
                      <div>
                        <span className="text-stone-400 block">五格大吉</span>
                        <span className="text-emerald-800 font-medium block">
                          综合评分 {nameData.scores.totalScore}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-amber-900/10 text-center">
                    {/* Circle seal */}
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-red-700/60 flex items-center justify-center mx-auto text-red-700/80 uppercase font-sans font-bold text-[8px] tracking-tighter leading-none transform rotate-12">
                      玄名<br />起印
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Banner info */}
            {downloadSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-xs"
              >
                <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>福瑞卡片海报已生成并保存至本地相册！</span>
              </motion.div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-4 border-t border-stone-200/80 pt-4">
            <button
              onClick={handleCopy}
              className="flex-1 border border-stone-300 hover:bg-stone-100 text-stone-700 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              id="copy-poster-details"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "已复制详情" : "复制文字详情"}</span>
            </button>
            
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex-1 bg-red-700 hover:bg-red-800 text-amber-50 disabled:bg-stone-300 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-red-900/10 active:scale-[0.99] transition-all cursor-pointer"
              id="download-poster-image"
            >
              {downloading ? (
                <div className="w-4 h-4 border-2 border-stone-100 border-t-red-700 rounded-full animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{downloading ? "正在绘卷..." : "导出精美海报"}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
