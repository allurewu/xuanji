import React, { useState } from 'react';
import { X, Check, CreditCard, Sparkles, Shield, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  tier: 'basic' | 'premium' | 'expert';
  onSuccess: (tier: 'basic' | 'premium' | 'expert') => void;
  surname: string;
}

export default function CheckoutModal({ isOpen, onClose, tier, onSuccess, surname }: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay'>('wechat');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'selection' | 'qr'>('selection');

  if (!isOpen) return null;

  const pricing = {
    basic: {
      name: "八字命理精算包",
      price: "19.9",
      oldPrice: "39",
      features: [
        "解锁完整的生辰八字日主强弱、格局分析",
        "喜用神推算细节及五行调侯治要",
        "五行平衡指数与日常冲忌回避指南",
        "赠送流年起名专属开运福袋指引"
      ]
    },
    premium: {
      name: "至尊起名升阶包",
      price: "59",
      oldPrice: "128",
      features: [
        "解锁额外 50 个特制高分国学好名",
        "传统三才五格吉凶及81数理详解",
        "音律、谐音、偏旁、生肖避忌三重交叉筛查表",
        "生成永久高清电子开运起名鉴定证书(可打印)"
      ]
    },
    expert: {
      name: "人工+AI名学国学定制",
      price: "199",
      oldPrice: "399",
      features: [
        "结合AI海量字库，名学专家24小时内人工一对一审核校验",
        "针对家族族谱、辈分字辈（辈限制字）独家配置方案",
        "赠送《新生儿成长命理契合白皮书》（共15页）",
        "3次免费人工微调名字服务"
      ]
    }
  };

  const current = pricing[tier];

  const handlePay = () => {
    setStep('qr');
    setIsProcessing(true);
    // Simulate real sweep connection or automatic checkout completion
    setTimeout(() => {
      setIsProcessing(false);
    }, 1500);
  };

  const simulateSuccess = () => {
    onSuccess(tier);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-stone-50 border border-amber-200/60 rounded-2xl shadow-2xl overflow-hidden font-serif"
          id="checkout-modal-card"
        >
          {/* Header background pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-stone-100 rounded-full blur-3xl -z-10" />
          
          <div className="p-6 border-b border-stone-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-6 bg-red-700 rounded-full" />
              <h3 className="text-xl font-bold text-stone-900">解锁专属福禄報告</h3>
            </div>
            <button 
              onClick={onClose} 
              className="p-1 rounded-full hover:bg-stone-200/50 text-stone-500 transition-colors"
              id="close-checkout"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[75vh]">
            {step === 'selection' ? (
              <div>
                <div className="text-center mb-6">
                  <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-xs rounded-full border border-amber-200 mb-2">
                    {current.name}
                  </span>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-3xl font-extrabold text-red-700">¥{current.price}</span>
                    <span className="text-sm text-stone-400 line-through">¥{current.oldPrice}</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">支付成功即刻在当前页面完全锁闭显示，助运「{surname}」门下麒麟儿</p>
                </div>

                <div className="bg-stone-100/60 p-4 rounded-xl border border-stone-200/50 mb-6">
                  <h4 className="text-sm font-semibold text-stone-800 flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    您将获得以下命理名学特权：
                  </h4>
                  <ul className="space-y-2.5 text-xs text-stone-600">
                    {current.features.map((feat, i) => (
                      <li key={i} className="flex gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Simulated Payment Method Selection */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold text-stone-500 mb-2">选择支付方式</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPaymentMethod('wechat')}
                      className={`flex items-center justify-center gap-2 py-3 border rounded-xl font-sans text-sm transition-all cursor-pointer ${
                        paymentMethod === 'wechat'
                          ? 'border-emerald-600 bg-emerald-50/40 text-emerald-800 font-medium'
                          : 'border-stone-200 hover:bg-stone-100 text-stone-600'
                      }`}
                      id="select-wechat-pay"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-stone-300 flex items-center justify-center">
                        {paymentMethod === 'wechat' && <span className="w-2 h-2 rounded-full bg-emerald-600" />}
                      </span>
                      <span>微信支付</span>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod('alipay')}
                      className={`flex items-center justify-center gap-2 py-3 border rounded-xl font-sans text-sm transition-all cursor-pointer ${
                        paymentMethod === 'alipay'
                          ? 'border-sky-600 bg-sky-50/40 text-sky-800 font-medium'
                          : 'border-stone-200 hover:bg-stone-100 text-stone-600'
                      }`}
                      id="select-alipay"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-stone-300 flex items-center justify-center">
                        {paymentMethod === 'alipay' && <span className="w-2 h-2 rounded-full bg-sky-600" />}
                      </span>
                      <span>支付宝</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handlePay}
                  className="w-full bg-red-700 hover:bg-red-800 text-amber-50 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-red-900/10 active:scale-[0.99] transition-all cursor-pointer"
                  id="submit-payment"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>立即支付 ¥{current.price} 解锁</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <h4 className="text-lg font-bold text-stone-900 mb-1">
                  正在使用 {paymentMethod === 'wechat' ? '微信' : '支付宝'} 安全支付
                </h4>
                <p className="text-xs text-stone-500 mb-6">本次支付为AI Studio沙盒模拟体验，无需扣费，扫码或直接点击【模拟成功】解锁信息</p>

                {/* Mimic QR Code Canvas */}
                <div className="relative p-4 bg-white border-2 border-stone-200 rounded-2xl shadow-md mb-6 flex flex-col items-center justify-center">
                  {isProcessing ? (
                    <div className="w-[180px] h-[180px] flex items-center justify-center">
                      <div className="relative">
                        <div className="w-12 h-12 border-4 border-amber-200 border-t-red-700 rounded-full animate-spin" />
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] text-red-800 font-bold">易</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="relative bg-stone-50 p-2 rounded-lg">
                        <QrCode className={`w-[160px] h-[160px] ${paymentMethod === 'wechat' ? 'text-emerald-700' : 'text-sky-700'}`} />
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-red-600/60 animate-bounce" />
                      </div>
                      <span className="text-[11px] text-stone-400 mt-2 font-mono">ORDER_ID: 玄名_{Math.floor(Date.now() / 1000000)}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => setStep('selection')}
                    className="flex-1 border border-stone-300 hover:bg-stone-100 text-stone-700 py-2.5 rounded-xl text-sm transition-all font-sans cursor-pointer"
                    id="back-to-payment"
                  >
                    返回修改
                  </button>
                  <button
                    onClick={simulateSuccess}
                    className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-stone-50 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1 shadow-md cursor-pointer"
                    id="assert-success"
                  >
                    <Check className="w-4 h-4" />
                    模拟支付成功
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-stone-400 font-sans">
              <Shield className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span>本系统由AI玄名易理大师加密核算，退款与数据安全有保障</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
