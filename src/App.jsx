import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone, Instagram, Sparkles, Bot, Loader2, ChevronDown, ChevronUp } from 'lucide-react';

// --- 自定義 Hook：實現高級捲動淡入效果 ---
const useScrollFadeIn = () => {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.unobserve(domRef.current);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return {
    ref: domRef,
    className: `transition-all duration-1000 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`
  };
};

// --- FadeIn 包裝組件 ---
const FadeInSection = ({ children, className = "" }) => {
  const fade = useScrollFadeIn();
  return (
    <div ref={fade.ref} className={`${fade.className} ${className}`}>
      {children}
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState(null);

  // AI 助手狀態
  const [aiTargetCompany, setAiTargetCompany] = useState("");
  const [aiTargetRole, setAiTargetRole] = useState("");
  const [aiPitch, setAiPitch] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState("");

  // 監聽捲動改變導航欄狀態
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 履歷數據
  const experiences = [
    {
      year: "2025.09 — 2026.01",
      company: "中兴通讯 (ZTE)",
      role: "资金部 · 财务经理实习生",
      details: [
        "资金活动内控管理：独立出具10余份资金活动内控管理报告，精准预警发现30笔被动扣款异常问题。",
        "流程优化：主导关停并转资金安全稽查，运用VBA工具优化银企未达分析流程，提升追踪效率与准确度。",
        "内控系统数字化建设：与多部门沟通、测试上线并迭代分级账户管理系统，提升资金安全与流程规范。",
        "专项风险研究：针对新业务场景收集资料，研报海外电商资金收单收款与电子债权凭证管理专题。",
        "经营型资金管理：主导常态化安全监控，包括风险银行资金监控、子公司余额统计及不可归集资金汇总。"
      ],
      tags: ["VBA", "资金内控", "数字化体系"]
    },
    {
      year: "2025.02 — 2025.06",
      company: "厦门象屿集团",
      role: "500强总部 · 财务实习生",
      details: [
        "账务核算：独立负责香港等8家下属公司全流程账务核算，包括编制底稿、EBS系统操作及经营预测。",
        "报表勾稽：负责合并信托财务报表核对，优化对数流程并建立差异追踪表，提升核对效率。",
        "对接审计：负责对接集团及香港子公司年度及发债审计，主导完成50余封海内外询证函核对。",
        "合规披露：配合德勤提供审计资料，推动修正10处附注问题，确保披露合规性。",
        "费用分析：主导搭建管理费用分析模版，运用VLOOKUP及透视表实现上半年差旅费可视化分析。"
      ],
      tags: ["EBS系统", "合并报表", "审计对接"]
    },
    {
      year: "2023.12 — 2024.03",
      company: "国金证券",
      role: "投行部 · 实习生",
      details: [
        "尽职调查：负责上百次实地走访筹备，制作访谈记录底稿，调查交易独立性，确保购销活动真实性。",
        "工商核查：利用企查查、iFinD等核查关联方及子公司工商信息，分析关联交易对经营的影响。",
        "财务核查：独立完成20余份穿行测试与细节测试底稿，负责合同、发票、运单的一致性核查。",
        "函证审计：累计发函300余封，跟函统计回函比例，协助会计师事务所完成货币资金实质性检查。"
      ],
      tags: ["IPO尽调", "穿行测试", "财务核查"]
    },
    {
      year: "2022.01 — 2022.03",
      company: "安永华明 (EY)",
      role: "审计实习生",
      details: [
        "年报审计：参与某机械设备行业10+家子公司年报审计，独立负责货币资金等3个报表项目的底稿编制。",
        "细节测试：抽取200余张凭证，对收入确认进行截止性测试，核对合同、发票及银行回单一致性。",
        "风险识别：成功发现3笔跨期确认的收入，推动客户调整账务，确保收入计入正确期间。"
      ],
      tags: ["年报审计", "细节测试", "风险识别"]
    }
  ];

  // 興趣生活數據
  const hobbies = [
    { name: "Life Aesthetics", title: "生活美学", image: "https://i.postimg.cc/XYGdDcYd/life4.jpg" },
    { name: "Travel Journey", title: "旅途印记", image: "https://i.postimg.cc/xdsQJHLg/life1.jpg" },
    { name: "Art & Culture", title: "文化探索", image: "https://i.postimg.cc/hGCnzxV2/life2.jpg" },
    { name: "Life Moments", title: "生活瞬间", image: "https://i.postimg.cc/Xv2WGF9Q/life3.jpg" }
  ];

  // ✨ Gemini API 調用邏輯
  const generateAIPitch = async () => {
    if (!aiTargetCompany || !aiTargetRole) {
      setAiError("请填写目标公司和岗位名称哦");
      return;
    }

    setIsGenerating(true);
    setAiError("");
    setAiPitch("");

    const apiKey = ""; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const systemPrompt = `你现在是徐文锦的专属求职AI推荐官。文锦是一名厦门大学审计专硕在读生，致力于成为懂业务、擅技术的复合型财务专家。
核心竞争力：准CPA(已过3门)、ACCA(10/13)、擅长SQL/VBA、有中兴/象屿/安永实习经历。
请为招聘公司生成一段150-200字左右的针对性推荐语。`;

    const payload = {
      contents: [{ parts: [{ text: `招聘公司：${aiTargetCompany}\n招聘岗位：${aiTargetRole}` }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    const fetchWithBackoff = async (retries = 5, delay = 1000) => {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("API请求失败");
        return await response.json();
      } catch (error) {
        if (retries === 0) throw error;
        await new Promise(res => setTimeout(res, delay));
        return fetchWithBackoff(retries - 1, delay * 2);
      }
    };

    try {
      const result = await fetchWithBackoff();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        setAiPitch(text);
      } else {
        throw new Error("返回格式异常");
      }
    } catch (error) {
      setAiError("抱歉，AI推荐官暂时开小差了，请稍后再试。");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#121212] font-sans selection:bg-[#121212] selection:text-[#F7F7F5]">
      
      {/* 導航欄 - 像素風佈局 */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#F7F7F5]/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tighter uppercase relative group overflow-hidden">
            <span>徐文锦.</span>
            <div className="absolute w-full h-[2px] bg-[#121212] bottom-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
          </a>
          <div className="hidden md:flex gap-5 text-sm font-medium tracking-wide">
            {[
              { id: 'experience', label: '实习履历' },
              { id: 'education', label: '教育背景' },
              { id: 'lifestyle', label: '兴趣生活' },
              { id: 'contact', label: '联系方式' }
            ].map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="font-mono text-xs font-bold border-2 border-[#121212] bg-white px-4 py-2 shadow-[3px_3px_0px_#121212] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="md:hidden font-mono text-xs font-bold border-2 border-[#121212] bg-white px-3 py-1.5 shadow-[2px_2px_0px_#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
            联系方式
          </a>
        </div>
      </nav>

      <main className="pt-24 md:pt-32">
        
        {/* Hero Section - 極簡置頂佈局 */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <FadeInSection>
            <div className="relative w-full h-[60vh] md:h-[75vh] rounded-[2rem] overflow-hidden group shadow-sm">
              <img 
                src="https://i.postimg.cc/tJtFkrrF/sheng-cheng-zhi-ye-xing-xiang-zhao-(3).png" 
                alt="徐文锦 职业形象照" 
                className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-700"></div>
              
              {/* 懸浮 Ask AI 按鈕 */}
              <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-10">
                <a href="#ai-assistant" className="px-6 py-3 bg-[#121212]/70 backdrop-blur-md text-white border border-white/20 rounded-full text-sm font-medium uppercase tracking-wide hover:bg-[#121212] hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-2xl">
                  ✨ Ask AI <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </FadeInSection>
        </section>

        {/* 教育背景 - 圖文並排 */}
        <section id="education" className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <div className="grid md:grid-cols-12 gap-8">
            {/* 左側：完整 Logo 展示 */}
            <FadeInSection className="md:col-span-4 flex flex-col gap-6">
              <div className="w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-[#121212]/5 group bg-white p-6 flex items-center justify-center">
                <img 
                  src="https://i.postimg.cc/LqZ3mLMK/xmu-logo.png" 
                  alt="厦门大学" 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-[#121212]/5 group bg-white p-6 flex items-center justify-center">
                <img 
                  src="https://i.postimg.cc/VSbWznPh/sdu-logo.png" 
                  alt="山东大学" 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </FadeInSection>

            {/* 右側：學歷細節 */}
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-8">
              <FadeInSection>
                <h3 className="text-xl md:text-2xl font-bold mb-2">厦门大学</h3>
                <p className="text-base md:text-lg text-[#666] mb-4">审计专硕 / 2024 - 2027</p>
                <ul className="text-sm text-[#888] space-y-2">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#121212]"></div>GPA 3.85/4 (专业前 20%)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#121212]"></div>大数据审计 / 内部审计实务</li>
                </ul>
              </FadeInSection>
              <FadeInSection>
                <h3 className="text-xl md:text-2xl font-bold mb-2">山东大学</h3>
                <p className="text-base md:text-lg text-[#666] mb-4">会计学学士 / 2020 - 2024</p>
                <ul className="text-sm text-[#888] space-y-2">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#121212]"></div>成绩 91.32/100 (专业前 5%)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#121212]"></div>国家奖学金 / 优秀毕业生</li>
                </ul>
              </FadeInSection>
              {/* 證書標籤 */}
              <FadeInSection className="sm:col-span-2 pt-6 border-t border-[#121212]/10 mt-2">
                <div className="flex flex-wrap gap-4">
                  <span className="px-5 py-2 border border-[#121212] rounded-full text-sm font-bold">CPA (3/6)</span>
                  <span className="px-5 py-2 border border-[#121212] rounded-full text-sm font-bold">ACCA (10/13)</span>
                  <span className="px-5 py-2 border border-[#121212] rounded-full text-sm font-bold">CTA (2/5)</span>
                  <span className="px-5 py-2 bg-[#121212] text-white rounded-full text-sm font-bold">SQL / VBA / Python</span>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* 實習履歷 - 手風琴交互 */}
        <section id="experience" className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <FadeInSection className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">实习履历</h2>
            <p className="text-xs text-[#888] mt-2 uppercase tracking-widest font-bold">点击展开详情</p>
          </FadeInSection>
          
          <div className="border-t border-[#121212]">
            {experiences.map((exp, idx) => (
              <FadeInSection key={idx}>
                <div 
                  onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  className={`group border-b border-[#121212]/20 py-6 md:py-8 flex flex-col cursor-pointer transition-all duration-500 px-6 -mx-6 md:px-10 md:-mx-10 rounded-2xl ${expandedIdx === idx ? 'bg-white shadow-xl' : 'hover:bg-white'}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="md:w-1/4 shrink-0">
                      <p className="text-xs md:text-sm font-bold tracking-widest text-[#888]">{exp.year}</p>
                    </div>
                    
                    <div className="md:w-1/2 flex-1">
                      <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-2 group-hover:translate-x-2 transition-transform duration-500 ease-out">{exp.company}</h3>
                      <p className="text-sm md:text-base font-medium text-[#444] mb-4">{exp.role}</p>
                      
                      {/* 詳情分點列表 */}
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedIdx === idx ? 'max-h-[800px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                        <ul className="space-y-4 border-l-2 border-[#121212]/10 pl-6">
                          {exp.details.map((detail, dIdx) => (
                            <li key={dIdx} className="text-sm md:text-base text-[#666] leading-relaxed relative">
                              <div className="absolute -left-[1.85rem] top-2.5 w-2 h-2 rounded-full bg-[#121212]"></div>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.tags.map((tag, i) => (
                          <span key={i} className="text-[10px] md:text-xs font-bold uppercase tracking-wider bg-[#F0F0EE] px-3 py-1.5 rounded-lg text-[#333] group-hover:bg-[#E5E5E3] transition-colors">{tag}</span>
                        ))}
                      </div>
                    </div>

                    <div className="hidden md:flex items-center justify-end md:w-1/6 pt-2">
                      <div className={`w-10 h-10 rounded-full border border-[#121212]/20 flex items-center justify-center transition-all duration-500 ${expandedIdx === idx ? 'bg-[#121212] text-white rotate-180' : 'group-hover:bg-[#121212] group-hover:text-white'}`}>
                        {expandedIdx === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* AI 助手模塊 */}
        <section id="ai-assistant" className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <FadeInSection className="bg-[#121212] rounded-[3rem] p-8 md:p-10 text-[#F7F7F5] shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="w-full md:w-5/12 z-10">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="text-amber-400" size={24} />
                <h2 className="text-2xl md:text-4xl font-black tracking-tight">AI 简历助手</h2>
              </div>
              <p className="text-[#A0A0A0] text-sm md:text-base mb-6">输入招聘信息，AI 将结合我的履历为您生成专属推荐语。</p>
              <div className="flex flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="公司名称 (如：京东)" 
                  value={aiTargetCompany}
                  onChange={(e) => setAiTargetCompany(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400"
                />
                <input 
                  type="text" 
                  placeholder="招聘岗位 (如：财务BP)" 
                  value={aiTargetRole}
                  onChange={(e) => setAiTargetRole(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400"
                />
                <button 
                  onClick={generateAIPitch}
                  disabled={isGenerating}
                  className="mt-2 w-full bg-amber-400 text-black font-bold py-3 rounded-2xl hover:bg-amber-300 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Bot size={18} />}
                  ✨ 生成专属推荐语
                </button>
              </div>
            </div>
            <div className="w-full md:w-7/12 z-10 min-h-[250px] bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-center">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center text-amber-400/80 gap-3 animate-pulse text-center">
                  <Bot size={40} /><p className="text-sm">AI 正在深度分析匹配度...</p>
                </div>
              ) : aiPitch ? (
                <div className="text-white/90 leading-relaxed text-sm md:text-base whitespace-pre-wrap">{aiPitch}</div>
              ) : aiError ? (
                <div className="text-red-400 text-sm">{aiError}</div>
              ) : (
                <div className="text-white/30 text-center flex flex-col items-center gap-3">
                  <Sparkles size={32} className="opacity-50" /><p className="text-sm">生成您的专属 Pitch...</p>
                </div>
              )}
            </div>
          </FadeInSection>
        </section>

        {/* 興趣生活 - 畫廊展示 */}
        <section id="lifestyle" className="mb-12 md:mb-16 overflow-hidden py-10 md:py-16 bg-[#121212] text-[#F7F7F5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
            <FadeInSection>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-3">Beyond <br/> the Desk.</h2>
              <p className="text-[#888] text-sm md:text-base max-w-md">热爱生活，保持好奇，探索工作之外的无限精彩。</p>
            </FadeInSection>
          </div>
          
          <div className="flex gap-4 md:gap-6 px-6 md:px-12 overflow-x-auto pb-6 scrollbar-hide snap-x">
            {hobbies.map((hobby, idx) => (
              <FadeInSection key={idx} className="shrink-0 w-[240px] md:w-[320px] snap-center">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group p-4 bg-white/5 border border-white/10">
                  <img 
                    src={hobby.image} 
                    alt={hobby.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-[#A0A0A0] mb-1">{hobby.name}</p>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{hobby.title}</h3>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* 聯絡區域 - 單行緊湊佈局 */}
        <section id="contact" className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24">
          <FadeInSection className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-[#121212]/5 text-center flex flex-col items-center overflow-hidden">
            <span className="inline-block px-5 py-2 border border-[#121212] rounded-full text-xs md:text-sm font-bold uppercase tracking-widest mb-6">Get in Touch</span>
            
            <p className="text-base md:text-lg text-[#666] mb-8 whitespace-nowrap">
              如果你对我的履历感兴趣，或者有任何合作/实习机会，欢迎随时与我联系。
            </p>
            
            <a href="mailto:xuwenjin4090@163.com" className="text-2xl md:text-3xl font-bold border-b-2 border-[#121212] pb-2 hover:text-[#666] hover:border-[#666] transition-colors mb-12">
              xuwenjin4090@163.com
            </a>

            <div className="flex flex-row flex-wrap md:flex-nowrap justify-center items-center gap-6 md:gap-16 w-full pt-10 border-t border-[#121212]/10">
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#F7F7F5] flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <span className="font-bold tracking-wide text-sm md:text-base whitespace-nowrap">(+86) 183-9580-4090</span>
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#F7F7F5] flex items-center justify-center">
                  <Instagram size={18} />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold tracking-wide text-sm md:text-base whitespace-nowrap">欢迎关注</span>
                  <span className="text-[#666] text-xs font-medium tracking-wide whitespace-nowrap">小红书号：Sissi4090</span>
                </div>
              </div>
            </div>
          </FadeInSection>
        </section>

      </main>

      <footer className="py-8 text-center border-t border-[#121212]/10 text-xs font-bold tracking-widest text-[#888] uppercase">
        © 2026 徐文锦. All Rights Reserved.
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}