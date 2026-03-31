/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Info, 
  History, 
  Copy, 
  Download,
  Menu,
  X,
  Star,
  Zap,
  ShieldCheck,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { BaziData, MOCK_RESULT } from './types';

// --- Components ---

const Navbar = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-bazi-black/90 backdrop-blur-md border-b border-bazi-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <Compass className="h-8 w-8 text-bazi-gold mr-2" />
            <span className="text-xl font-serif font-bold text-bazi-gold tracking-widest">智能八字排盘</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['首页', '八字测算', '命理解析', '使用说明', '关于我们'].map((item) => (
              <button 
                key={item} 
                onClick={() => onNavigate(item === '首页' ? 'home' : item === '八字测算' ? 'form' : 'home')}
                className="text-gray-300 hover:text-bazi-gold transition-colors text-sm font-medium"
              >
                {item}
              </button>
            ))}
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-bazi-gold">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bazi-black border-b border-bazi-gold/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {['首页', '八字测算', '命理解析', '使用说明', '关于我们'].map((item) => (
                <button 
                  key={item}
                  onClick={() => {
                    onNavigate(item === '首页' ? 'home' : item === '八字测算' ? 'form' : 'home');
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:bg-bazi-gold/10 hover:text-bazi-gold rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onStart }: { onStart: () => void }) => (
  <section className="relative pt-32 pb-20 overflow-hidden">
    <div className="absolute inset-0 bg-pattern -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-bazi-black mb-6 tracking-tight">
          输入生辰信息，智能生成专属八字命盘
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          结合传统四柱排盘逻辑，快速查看五行、十神、日主与基础命理分析。
          探索东方智慧，洞察人生起伏。
        </p>
        <button 
          onClick={onStart}
          className="px-10 py-4 bg-bazi-black text-bazi-gold font-serif text-lg rounded-full shadow-2xl hover:bg-bazi-red hover:text-white transition-all duration-300 group flex items-center mx-auto"
        >
          立即测算
          <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
      
      <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { icon: <Compass className="w-8 h-8" />, title: "智能排盘", desc: "精准还原四柱干支" },
          { icon: <Zap className="w-8 h-8" />, title: "五行分析", desc: "透视金木水火土平衡" },
          { icon: <Star className="w-8 h-8" />, title: "命格解读", desc: "深度解析十神格局" },
          { icon: <TrendingUp className="w-8 h-8" />, title: "运势参考", desc: "把握人生关键节点" }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-bazi-gold/10 text-bazi-gold rounded-xl flex items-center justify-center mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-500 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const BaziForm = ({ onSubmit }: { onSubmit: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'male',
    year: '1995',
    month: '10',
    day: '24',
    hour: '10',
    calendarType: 'solar',
    birthPlace: ''
  });

  const years = Array.from({ length: 100 }, (_, i) => (2025 - i).toString());
  const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4">填写生辰信息</h2>
          <p className="text-gray-500">请确保出生时间准确，以便获得更精准的排盘结果</p>
        </div>
        
        <form 
          onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }}
          className="space-y-8 glass-card p-8 md:p-12 rounded-3xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <User className="w-4 h-4 mr-2 text-bazi-gold" /> 姓名 (可选)
              </label>
              <input 
                type="text" 
                placeholder="请输入姓名"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-bazi-gold focus:border-transparent outline-none transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <Compass className="w-4 h-4 mr-2 text-bazi-gold" /> 性别
              </label>
              <div className="flex space-x-4">
                {['male', 'female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setFormData({...formData, gender: g})}
                    className={`flex-1 py-3 rounded-xl border transition-all ${
                      formData.gender === g 
                        ? 'bg-bazi-black text-bazi-gold border-bazi-black' 
                        : 'bg-white text-gray-500 border-gray-200 hover:border-bazi-gold'
                    }`}
                  >
                    {g === 'male' ? '乾造 (男)' : '坤造 (女)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-700 flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-bazi-gold" /> 出生日期
            </label>
            <div className="grid grid-cols-3 gap-4">
              <select 
                className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bazi-gold"
                value={formData.year}
                onChange={(e) => setFormData({...formData, year: e.target.value})}
              >
                {years.map(y => <option key={y} value={y}>{y}年</option>)}
              </select>
              <select 
                className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bazi-gold"
                value={formData.month}
                onChange={(e) => setFormData({...formData, month: e.target.value})}
              >
                {months.map(m => <option key={m} value={m}>{m}月</option>)}
              </select>
              <select 
                className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bazi-gold"
                value={formData.day}
                onChange={(e) => setFormData({...formData, day: e.target.value})}
              >
                {days.map(d => <option key={d} value={d}>{d}日</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <Clock className="w-4 h-4 mr-2 text-bazi-gold" /> 出生时辰
              </label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bazi-gold"
                value={formData.hour}
                onChange={(e) => setFormData({...formData, hour: e.target.value})}
              >
                {hours.map(h => <option key={h} value={h}>{h}:00</option>)}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <Info className="w-4 h-4 mr-2 text-bazi-gold" /> 历法类型
              </label>
              <div className="flex space-x-4">
                {['solar', 'lunar'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData({...formData, calendarType: t})}
                    className={`flex-1 py-3 rounded-xl border transition-all ${
                      formData.calendarType === t 
                        ? 'bg-bazi-black text-bazi-gold border-bazi-black' 
                        : 'bg-white text-gray-500 border-gray-200 hover:border-bazi-gold'
                    }`}
                  >
                    {t === 'solar' ? '公历' : '农历'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-bazi-gold" /> 出生地 (可选)
            </label>
            <input 
              type="text" 
              placeholder="请输入出生城市"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-bazi-gold outline-none transition-all"
              value={formData.birthPlace}
              onChange={(e) => setFormData({...formData, birthPlace: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-bazi-black text-bazi-gold font-serif text-xl rounded-xl shadow-xl hover:bg-bazi-red hover:text-white transition-all duration-300"
          >
            开始排盘
          </button>
        </form>
      </div>
    </section>
  );
};

const ResultPage = ({ data }: { data: BaziData }) => {
  const elements = [
    { name: '金', key: 'metal', color: 'bg-yellow-400' },
    { name: '木', key: 'wood', color: 'bg-green-500' },
    { name: '水', key: 'water', color: 'bg-blue-500' },
    { name: '火', key: 'fire', color: 'bg-red-500' },
    { name: '土', key: 'earth', color: 'bg-amber-700' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
    >
      {/* Basic Info */}
      <div className="glass-card p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-bazi-black rounded-full flex items-center justify-center text-bazi-gold text-2xl font-serif">
            {data.name?.[0] || '命'}
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold">{data.name || '匿名用户'}</h2>
            <p className="text-gray-500 text-sm">{data.gender === 'male' ? '乾造' : '坤造'} · {data.calendarType === 'solar' ? '公历' : '农历'}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">出生时间</p>
          <p className="font-serif text-lg">{data.birthTime}</p>
        </div>
      </div>

      {/* Four Pillars Chart */}
      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {['时柱', '日柱', '月柱', '年柱'].map((title, i) => {
          const keys = ['hour', 'day', 'month', 'year'] as const;
          const pillar = data.fourPillars[keys[i]];
          return (
            <div key={title} className="glass-card rounded-2xl overflow-hidden text-center">
              <div className="bg-bazi-black text-bazi-gold py-2 text-xs font-serif">{title}</div>
              <div className="p-4 space-y-4">
                <div className="text-gray-400 text-xs">{pillar.tenGod}</div>
                <div className="text-4xl md:text-6xl font-serif font-bold text-bazi-red">{pillar.stem}</div>
                <div className="text-4xl md:text-6xl font-serif font-bold text-bazi-black">{pillar.branch}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Five Elements */}
        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-xl font-serif font-bold mb-6 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-bazi-gold" /> 五行统计
          </h3>
          <div className="space-y-6">
            {elements.map((el) => {
              const count = (data.fiveElements as any)[el.key];
              const percentage = (count / 8) * 100;
              return (
                <div key={el.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{el.name}</span>
                    <span className="text-gray-500">{count} 个</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full ${el.color}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Day Master */}
        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center">
              <User className="w-5 h-5 mr-2 text-bazi-gold" /> 日主分析
            </h3>
            <div className="text-center mb-6">
              <div className="inline-block px-6 py-2 bg-bazi-red text-white rounded-full text-xl font-serif mb-4">
                {data.dayMaster.element}
              </div>
              <p className="text-gray-600 leading-relaxed">{data.dayMaster.description}</p>
            </div>
          </div>
          <div className="p-4 bg-bazi-gold/10 rounded-2xl border border-bazi-gold/20">
            <p className="text-sm text-bazi-gold font-bold mb-1">日主强弱</p>
            <p className="text-lg font-serif">{data.dayMaster.strength}</p>
          </div>
        </div>
      </div>

      {/* Ten Gods */}
      <div className="glass-card p-8 rounded-3xl">
        <h3 className="text-xl font-serif font-bold mb-6 flex items-center">
          <Star className="w-5 h-5 mr-2 text-bazi-gold" /> 十神分布
        </h3>
        <div className="flex flex-wrap gap-3">
          {data.tenGods.map((god, i) => (
            <span key={i} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 shadow-sm">
              {god}
            </span>
          ))}
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="glass-card p-8 rounded-3xl">
        <h3 className="text-xl font-serif font-bold mb-8 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-bazi-gold" /> 命理简析
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            { label: '性格倾向', text: data.analysis.personality },
            { label: '事业方向', text: data.analysis.career },
            { label: '财运参考', text: data.analysis.wealth },
            { label: '感情参考', text: data.analysis.relationship },
            { label: '健康参考', text: data.analysis.health },
          ].map((item) => (
            <div key={item.label} className="space-y-2">
              <h4 className="font-bold text-bazi-red border-l-4 border-bazi-red pl-3">{item.label}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button className="flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          <Copy className="w-4 h-4 mr-2" /> 复制结果
        </button>
        <button className="flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          <Download className="w-4 h-4 mr-2" /> 保存截图
        </button>
        <button className="flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          <History className="w-4 h-4 mr-2" /> 历史记录
        </button>
      </div>

      {/* Disclaimer */}
      <div className="text-center text-gray-400 text-xs py-10 space-y-2">
        <p>温馨提示：本结果仅供传统文化研究与娱乐参考，不构成现实决策依据。</p>
        <p>© 2026 智能八字排盘 · 东方智慧与现代科技的结合</p>
      </div>
    </motion.div>
  );
};

const LoadingOverlay = () => (
  <div className="fixed inset-0 z-[100] bg-bazi-black/80 backdrop-blur-xl flex flex-col items-center justify-center text-bazi-gold">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="mb-6"
    >
      <Compass className="w-16 h-16" />
    </motion.div>
    <h2 className="text-2xl font-serif tracking-widest mb-2">正在推演命盘...</h2>
    <p className="text-bazi-gold/60 text-sm">结合生辰八字，洞察五行玄机</p>
  </div>
);

const FAQ = () => (
  <section className="py-20 bg-bazi-cream/50">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-serif font-bold text-center mb-12">常见问题</h2>
      <div className="space-y-6">
        {[
          { q: "什么是八字？", a: "八字，又称四柱，是指一个人出生的年、月、日、时。每个时间单位由一个天干和一个地支组成，共八个字，故称八字。" },
          { q: "八字测算依据是什么？", a: "主要依据阴阳五行学说，通过分析天干地支之间的生克制化关系，推演一个人的性格、运势及人生走向。" },
          { q: "结果是否绝对准确？", a: "八字排盘是传统文化的一种分析工具，结果受多种因素影响。本站提供的信息仅供参考和娱乐，不应作为人生重大决策的唯一依据。" }
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl">
            <h4 className="font-bold mb-2 flex items-center">
              <Info className="w-4 h-4 mr-2 text-bazi-gold" /> {item.q}
            </h4>
            <p className="text-gray-600 text-sm">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-bazi-black text-gray-400 py-12 border-t border-bazi-gold/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="flex items-center mb-6">
            <Compass className="h-6 w-6 text-bazi-gold mr-2" />
            <span className="text-lg font-serif font-bold text-bazi-gold tracking-widest">智能八字排盘</span>
          </div>
          <p className="text-sm leading-relaxed">
            致力于将传统东方命理智慧与现代数据科技相结合，为用户提供专业、简洁、高级的在线排盘分析服务。
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">快速链接</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-bazi-gold transition-colors">免责声明</a></li>
            <li><a href="#" className="hover:text-bazi-gold transition-colors">隐私政策</a></li>
            <li><a href="#" className="hover:text-bazi-gold transition-colors">联系我们</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">联系方式</h4>
          <p className="text-sm mb-4">邮箱：contact@bazi-ai.com</p>
          <div className="flex space-x-4">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-bazi-gold hover:text-bazi-black transition-all cursor-pointer">
              <Zap className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-bazi-gold hover:text-bazi-black transition-all cursor-pointer">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-gray-800 text-center text-xs">
        <p>© 2026 智能八字排盘. All Rights Reserved. 传统文化研究专用.</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [resultData, setResultData] = useState<BaziData | null>(null);

  const handleStart = () => {
    setCurrentPage('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (formData: any) => {
    setIsLoading(true);
    // Simulate calculation time
    setTimeout(() => {
      setIsLoading(false);
      setResultData({
        ...MOCK_RESULT,
        name: formData.name || MOCK_RESULT.name,
        gender: formData.gender as any,
        calendarType: formData.calendarType as any,
        birthTime: `${formData.year}年${formData.month}月${formData.day}日 ${formData.hour}:00`
      });
      setCurrentPage('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={(page) => {
        setCurrentPage(page);
        if (page === 'home') setResultData(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onStart={handleStart} />
              <FAQ />
            </motion.div>
          )}
          
          {currentPage === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <BaziForm onSubmit={handleSubmit} />
            </motion.div>
          )}
          
          {currentPage === 'result' && resultData && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <ResultPage data={resultData} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      
      {isLoading && <LoadingOverlay />}
    </div>
  );
}
