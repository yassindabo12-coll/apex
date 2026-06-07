import React, { useState, useMemo, useEffect } from 'react';
import {
  Shield,
  Zap,
  BarChart3,
  Users,
  Flame,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Coins,
  Globe,
  Sparkles,
  CheckCircle2,
  MousePointer,
  Fingerprint,
  Share2,
  Copy,
  Award,
  Wallet,
  PhoneCall,
  ExternalLink,
  Percent,
  Calculator,
  Laptop
} from 'lucide-react';
import { CASINO_BRANDS, COMMISSION_TIERS, PROGRAM_FAQ, HIGHLIGHTS } from './data';
import { ApplicationFormData, CasinoBrand } from './types';

export default function App() {
  // Calculator State
  const [players, setPlayers] = useState<number>(35);
  const [ngr, setNgr] = useState<number>(800);

  // FAQ Expanded State
  const [expandedFaq, setExpandedFaq] = useState<string | null>('faq-1');

  // Multi-brand Selected Tab
  const [selectedBrand, setSelectedBrand] = useState<CasinoBrand>(CASINO_BRANDS[0]);

  // Form State
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: '',
    email: '',
    trafficSource: 'SEO / Blog',
    channelUrl: '',
    contactMethod: 'Telegram',
    contactId: '',
    experience: 'junior'
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionStep, setSubmissionStep] = useState<number>(0);
  const [generatedPromoCode, setGeneratedPromoCode] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Notification notification messages
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Live links preview
  const liveReferralLink = useMemo(() => {
    const code = formData.name ? formData.name.toLowerCase().replace(/[^a-z0-9]/g, '_') : 'apex';
    return `https://apex.casino/track?aff=${code || 'partner_id'}`;
  }, [formData.name]);

  // Commission Metrics calculation
  const calculations = useMemo(() => {
    // Math to determine correct tier percentage
    let tierPercent = 30;
    let currentTierName = 'Initiate';
    for (const tier of COMMISSION_TIERS) {
      if (players >= tier.minPlayers) {
        tierPercent = tier.percentage;
        currentTierName = tier.tierName;
      }
    }

    const totalNgr = players * ngr;
    const monthlyPayout = totalNgr * (tierPercent / 100);
    const yearlyPayout = monthlyPayout * 12;

    return {
      tierPercent,
      currentTierName,
      totalNgr,
      monthlyPayout,
      yearlyPayout
    };
  }, [players, ngr]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.contactId) {
      showNotification('⚠️ Please complete all required telemetry fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionStep(1);

    // Simulated Cyber Onboarding Steps
    setTimeout(() => {
      setSubmissionStep(2);
      setTimeout(() => {
        setSubmissionStep(3);
        setTimeout(() => {
          setSubmissionStep(4);
          setTimeout(() => {
            const finalCode = 'APX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
            setGeneratedPromoCode(finalCode);
            setIsSubmitting(false);
            setFormSubmitted(true);
            showNotification('⚡ Live Node Onboarding Confirmed!');
          }, 800);
        }, 800);
      }, 800);
    }, 800);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    showNotification('💥 Copied key link string to terminal clipboard');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-gray-100 font-sans cursor-default overflow-x-hidden relative">

      {/* Cyber ambient grids and neon blurs */}
      <div className="absolute inset-0 cyber-grid pointer-events-none z-0"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-cyan/10 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-purple/10 blur-[120px] pointer-events-none z-0"></div>

      {/* Subtle top notification indicator */}
      {notification && (
        <div id="telemetry-toast" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-cyber-dark border border-cyber-cyan/50 text-cyber-cyan font-mono text-xs tracking-wider uppercase rounded-md shadow-[0_0_20px_rgba(0,240,255,0.25)] flex items-center gap-3 transition-all duration-300">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping"></span>
          {notification}
        </div>
      )}

      {/* Primary Container */}
      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10 flex flex-col min-h-screen justify-between">
        
        {/* Sleek Mini HUD Navigation Header */}
        <header id="apex-nav-header" className="flex flex-col sm:flex-row items-center justify-between border-b border-cyber-cyan/15 pb-6 mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-cyber-dark border border-cyber-cyan/40 flex items-center justify-center font-bold text-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.15)] select-none">
              A
            </div>
            <div>
              <h1 className="text-xl font-bold uppercase tracking-[0.2em] text-white flex items-center gap-1.5">
                APEX <span className="text-cyber-cyan neon-text-glow font-light">PARTNERS</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-[#566580] font-mono">
                Casino Intelligence & Network
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="bg-cyber-dark border border-cyber-cyan/10 py-1.5 px-3 rounded text-gray-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
              <span className="text-[10px] text-gray-500 uppercase">SERVER STATE:</span>
              <span className="font-semibold text-gray-300">STABLE</span>
            </div>

            <div className="text-right hidden md:block">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">REGISTRATION INTERVAL</p>
              <p className="text-xs text-cyber-cyan uppercase font-bold">JUNE 2026 // OPEN</p>
            </div>
          </div>
        </header>

        {/* MAIN PRESENTATION SECTION */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* LEFT PANEL: HERO + INTUITIVE STATS + BRANDS (7 COLS) */}
          <section className="lg:col-span-12 xl:col-span-7 space-y-8">
            
            {/* The Ultimate Neon Cyber Deck Card */}
            <div id="apex-main-deck" className="relative overflow-hidden bg-gradient-to-br from-cyber-dark to-[#0b1021] border border-cyber-cyan/20 p-8 rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.05)] neon-border-glow-hover transition-all duration-300">
              
              {/* Absolutes for neon vibes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyber-cyan/10 to-transparent pointer-events-none"></div>
              
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="px-3 py-1 text-[10px] uppercase font-mono tracking-widest bg-cyber-cyan/10 border border-cyber-cyan/35 text-cyber-cyan rounded">
                  EXCLUSIVE PARTNERSHIP CORE
                </span>
                <span className="text-xs text-gray-500 font-mono">CODEID: // APX-849X</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight uppercase">
                CYBERNETIC <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-blue font-black tracking-wide pr-2">
                  CASINO TRAFFIC
                </span> <br/>
                MONETIZATION
              </h2>

              <p className="mt-4 text-gray-400 text-sm md:text-base leading-relaxed font-sans max-w-xl">
                Partner directly with <span className="text-white font-medium">APEX Partners</span>. Leverage ultra-converting high-security casino games built on real-time on-chain infrastructure to transform your organic gambling flow into sustainable weekly payouts.
              </p>

              {/* Multi-tier Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-cyber-cyan/10 font-mono">
                {HIGHLIGHTS.map((h, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">{h.unit}</p>
                    <p className="text-lg font-bold text-cyber-cyan neon-text-glow">{h.value}</p>
                    <p className="text-[9px] text-gray-400/80 leading-normal">{h.sub}</p>
                  </div>
                ))}
              </div>

              {/* Dynamic Action Target Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">
                <a 
                  href="#application-engine" 
                  className="px-6 py-3 bg-cyber-cyan hover:bg-transparent text-cyber-dark hover:text-cyber-cyan font-bold uppercase tracking-wider text-xs rounded transition-all duration-300 border border-cyber-cyan shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center gap-2 group cursor-pointer"
                >
                  Join Affiliate Deck
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                <a 
                  href="#brand-selection" 
                  className="px-6 py-3 bg-cyber-dark/50 hover:bg-cyber-cyan/10 text-gray-300 hover:text-white font-bold uppercase tracking-wider text-xs rounded transition-all duration-300 border border-cyber-cyan/25 flex items-center gap-2 cursor-pointer"
                >
                  Inspect Custom Brands
                  <Fingerprint className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* HIGH CONVERTING CASINO BRANDS CAROUSEL SECTOR */}
            <div id="brand-selection" className="bg-cyber-dark/80 border border-cyber-cyan/15 rounded-xl p-6 relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                    SYSTEM BRAND DIRECTORY
                  </h3>
                  <p className="text-xs text-gray-500 font-mono">Exclusive high-player retention conversion channels</p>
                </div>
                
                {/* Visual badge highlight */}
                <div className="flex items-center gap-2 bg-cyber-cyan/5 px-3 py-1 rounded border border-cyber-cyan/10">
                  <Flame className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                  <span className="text-[10px] font-mono text-cyber-cyan uppercase font-semibold">Active: 4 Brands</span>
                </div>
              </div>

              {/* Mini Horizontal Navigation Cards for Brands */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-6">
                {CASINO_BRANDS.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => setSelectedBrand(brand)}
                    className={`p-3 rounded text-left border flex items-center gap-2 transition-all duration-300 ${
                      selectedBrand.id === brand.id
                        ? 'bg-cyber-cyan/10 border-cyber-cyan shadow-[inset_0_0_10px_rgba(0,240,255,0.1)]'
                        : 'bg-cyber-dark hover:bg-cyber-cyan/5 border-cyber-cyan/10 hover:border-cyber-cyan/30'
                    }`}
                  >
                    <span className="text-xl">{brand.logo}</span>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold font-mono tracking-tight text-white truncate">{brand.name}</p>
                      <p className="text-[9px] text-cyber-cyan font-mono font-medium">{brand.revShare} Rev</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Brand Information Expanded Console Card */}
              <div className="bg-[#0c1226] border border-cyber-cyan/10 rounded-lg p-5 relative overflow-hidden transition-all duration-300">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyber-cyan to-cyber-blue"></div>
                
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3 ml-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-cyber-cyan font-bold">{selectedBrand.logo}</span>
                      <h4 className="text-base font-extrabold text-white tracking-wide uppercase font-mono">{selectedBrand.name}</h4>
                      <span className="text-[9px] font-mono bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/25 px-2 py-0.5 rounded uppercase">
                        {selectedBrand.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 font-mono uppercase mt-1">Exclusive Live Deal ID: APX-{selectedBrand.id.toUpperCase()}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="text-right">
                      <p className="text-[9px] text-gray-500 uppercase">Avg conversion</p>
                      <p className="text-sm font-bold text-[#10b981]">{selectedBrand.conversionRate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-gray-500 uppercase">CPA Metric</p>
                      <p className="text-sm font-bold text-cyber-cyan">{selectedBrand.cpa}</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed ml-3 mt-4 mb-5 max-w-2xl font-sans">
                  {selectedBrand.description}
                </p>

                {/* Sub-interactive Promo Generator inside details */}
                <div className="ml-3 pt-4 border-t border-cyber-cyan/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyber-cyan" />
                    <span className="text-gray-400 font-mono">Postbacks & custom banners available</span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      if (!formData.name) {
                        showNotification('⚠️ Register an account on the right deck to capture this brand link.');
                      } else {
                        copyToClipboard(`https://apex.casino/track?aff=${formData.name.toLowerCase()}&brand=${selectedBrand.id}`);
                      }
                    }}
                    className="p-1 px-3 bg-cyber-dark hover:bg-cyber-cyan/10 border border-cyber-cyan/20 active:scale-95 text-cyber-cyan font-mono text-[10px] font-medium rounded uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 pointer-events-auto"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Get Tracking Link
                  </button>
                </div>
              </div>
            </div>

          </section>

          {/* RIGHT PANEL: DYNAMIC REVENUE METRICS + SIGNUP FORM (5 COLS) */}
          <section className="lg:col-span-12 xl:col-span-5 space-y-8">
            
            {/* Live Interactive Commission Calculator */}
            <div id="calculator" className="bg-cyber-dark/85 border border-cyber-cyan/20 rounded-xl p-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-cyan/5 to-transparent pointer-events-none"></div>
              
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-cyber-cyan" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  PARTNER ESTIMATOR
                </h3>
              </div>
              <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6">
                Adjust the telemetry points to predict your weekly/monthly affiliate yields under the standard APEX RevShare matrix.
              </p>

              {/* Slider 1: Active Depositing Players */}
              <div className="space-y-2 mb-5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 uppercase">Active Monthly Depositors:</span>
                  <span className="text-cyber-cyan font-bold text-sm bg-cyber-cyan/5 border border-cyber-cyan/20 px-2.5 py-0.5 rounded">{players} Users</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="150"
                  value={players}
                  onChange={(e) => setPlayers(parseInt(e.target.value))}
                  className="w-full accent-cyber-cyan bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-500 font-mono">
                  <span>1 User</span>
                  <span>50 Users</span>
                  <span>100 Users</span>
                  <span>150+ Users</span>
                </div>
              </div>

              {/* Slider 2: Average NGR (Net Gaming Revenue) per Player */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 uppercase">Avg Player NGR monthly:</span>
                  <span className="text-cyber-cyan font-bold text-sm bg-cyber-cyan/5 border border-cyber-cyan/20 px-2.5 py-0.5 rounded">€{ngr}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="3000"
                  step="50"
                  value={ngr}
                  onChange={(e) => setNgr(parseInt(e.target.value))}
                  className="w-full accent-cyber-cyan bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-500 font-mono">
                  <span>€50</span>
                  <span>€1,000</span>
                  <span>€2,000</span>
                  <span>€3,000 max</span>
                </div>
              </div>

              {/* Dynamic Live Counter Output */}
              <div className="bg-[#0b1022] border border-cyber-cyan/15 rounded-lg p-5 space-y-4">
                
                <div className="flex items-center justify-between text-xs font-mono pt-1">
                  <span className="text-gray-500 uppercase">Identified tier:</span>
                  <span className="text-white font-semibold uppercase tracking-wider flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-cyber-cyan" />
                    {calculations.currentTierName} ({calculations.tierPercent}%)
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-500 uppercase">Generated network NGR:</span>
                  <span className="text-gray-300 font-semibold">€{calculations.totalNgr.toLocaleString()}</span>
                </div>

                <div className="border-t border-cyber-cyan/10 pt-4 text-center">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Estimated Monthly Share</p>
                  <p className="text-3xl md:text-4xl font-black text-cyber-cyan mt-1 font-sans tracking-tight neon-text-glow-strong">
                    €{Math.round(calculations.monthlyPayout).toLocaleString()}
                  </p>
                  <p className="text-[10px] text-[#10b981] font-mono mt-1 font-semibold block uppercase">
                    Approx. €{(Math.round(calculations.yearlyPayout)).toLocaleString()} / Annually
                  </p>
                </div>
              </div>
            </div>

            {/* Application Onboarding Engine */}
            <div id="application-engine" className="bg-cyber-dark/85 border border-cyber-cyan/20 rounded-xl p-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple"></div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-5 h-5 text-cyber-cyan" />
                  <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                    PARTNER ONBOARDING
                  </h3>
                </div>
                <span className="text-[10px] bg-cyber-cyan/10 text-cyber-cyan px-2 py-0.5 rounded font-mono font-semibold uppercase">SECURE</span>
              </div>

              {/* Onboarding States Flow */}
              {!formSubmitted ? (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  
                  {isSubmitting ? (
                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 font-mono">
                      <div className="w-12 h-12 rounded-full border-t-2 border-r-2 border-cyber-cyan animate-spin"></div>
                      <div className="space-y-1.5">
                        <p className="text-sm font-bold text-cyber-cyan uppercase tracking-wider">SECURE TELEMETRY ONBOARDING</p>
                        <p className="text-xs text-gray-500">Executing node verification algorithms...</p>
                      </div>

                      <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden mt-4">
                        <div 
                          className="h-full bg-cyber-cyan transition-all duration-300"
                          style={{ width: `${submissionStep * 25}%` }}
                        ></div>
                      </div>

                      <div className="text-[11px] text-gray-400 space-y-1 animate-pulse">
                        <p className={submissionStep >= 1 ? "text-cyber-cyan" : "text-gray-600"}>[1/4] Checking referral syntax protocols...</p>
                        <p className={submissionStep >= 2 ? "text-cyber-cyan" : "text-gray-600"}>[2/4] Authenticating email coordinates...</p>
                        <p className={submissionStep >= 3 ? "text-cyber-cyan" : "text-gray-600"}>[3/4] Establishing secure partner routing token...</p>
                        <p className={submissionStep >= 4 ? "text-cyber-cyan" : "text-gray-600"}>[4/4] Finalizing unique campaign hash...</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans mb-3">
                        Initialize your secure agency terminal instantly. Our affiliate managers verify sources within 24 hours.
                      </p>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Code / Partner Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. APEX_STREAMER"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-slate-950/80 border border-cyber-cyan/20 focus:border-cyber-cyan p-2.5 rounded text-white text-xs font-mono outline-none transition-all"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Communications Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="agent@domain.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-slate-950/80 border border-cyber-cyan/20 focus:border-cyber-cyan p-2.5 rounded text-white text-xs font-mono outline-none transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Primary Traffic</label>
                          <select
                            value={formData.trafficSource}
                            onChange={(e) => setFormData({ ...formData, trafficSource: e.target.value })}
                            className="w-full bg-slate-950/80 border border-cyber-cyan/20 focus:border-cyber-cyan p-2.5 rounded text-white text-xs font-mono font-medium outline-none transition-all"
                          >
                            <option value="SEO / Blog">SEO / Casino Blog</option>
                            <option value="Twitch / Kick Stream">Twitch / Kick Stream</option>
                            <option value="Telegram / Socials">Telegram Channels</option>
                            <option value="PPC / Media Buy">PPC & Media Buying</option>
                            <option value="Email / Newsletter">Newsletter List</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Experience Hub</label>
                          <div className="flex bg-slate-950/80 border border-cyber-cyan/20 rounded p-1">
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, experience: 'junior' })}
                              className={`flex-1 py-1.5 text-[10px] font-mono rounded uppercase transition-all duration-300 ${
                                formData.experience === 'junior' 
                                  ? 'bg-cyber-cyan/15 text-cyber-cyan font-bold border border-cyber-cyan/20' 
                                  : 'text-gray-500 hover:text-gray-300'
                              }`}
                            >
                              New
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, experience: 'pro' })}
                              className={`flex-1 py-1.5 text-[10px] font-mono rounded uppercase transition-all duration-300 ${
                                formData.experience === 'pro' 
                                  ? 'bg-cyber-purple/15 text-cyber-purple font-bold border border-cyber-purple/20' 
                                  : 'text-gray-500 hover:text-gray-300'
                              }`}
                            >
                              Pro
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Contact Type</label>
                          <select
                            value={formData.contactMethod}
                            onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value as any })}
                            className="w-full bg-slate-950/80 border border-cyber-cyan/20 focus:border-cyber-cyan p-2.5 rounded text-white text-xs font-mono outline-none transition-all"
                          >
                            <option value="Telegram">Telegram</option>
                            <option value="Skype">Skype</option>
                            <option value="Discord">Discord</option>
                            <option value="Email">Email</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Id / Handle *</label>
                          <input
                            type="text"
                            required
                            placeholder="@handle"
                            value={formData.contactId}
                            onChange={(e) => setFormData({ ...formData, contactId: e.target.value })}
                            className="w-full bg-slate-950/80 border border-cyber-cyan/20 focus:border-cyber-cyan p-2.5 rounded text-white text-xs font-mono outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Display live interactive link based on input */}
                      <div className="bg-slate-950 border border-cyber-cyan/10 rounded p-3 text-xs font-mono space-y-1 mt-2">
                        <span className="text-gray-500 text-[9px] uppercase tracking-widest block">CYBER ASSIGNED DEFAULT ROUTE:</span>
                        <p className="text-cyber-cyan truncate select-all">{liveReferralLink}</p>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-dark font-extrabold text-xs uppercase tracking-widest rounded hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Zap className="w-4 h-4 fill-cyber-dark" />
                        SUBMIT AGENT APPLICATION
                      </button>
                    </>
                  )}
                </form>
              ) : (
                <div className="p-4 bg-slate-950/80 border border-cyber-cyan/30 rounded-lg space-y-5 relative">
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyber-cyan/10 border border-cyber-cyan flex items-center justify-center text-cyber-cyan">
                      <CheckCircle2 className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">NODE GENERATED INSTANTLY</h4>
                      <p className="text-[10px] text-[#10b981] font-mono">ONBOARDING COMPLETED SUCCESS</p>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-cyber-cyan/10 pt-4">
                    <div className="text-xs space-y-1">
                      <span className="text-gray-500 font-mono text-[9px] uppercase tracking-widest">ASSIGNED PROMO DECK ID:</span>
                      <div className="bg-slate-900 border border-cyber-cyan/25 rounded p-2 flex items-center justify-between">
                        <span className="text-white font-mono font-bold font-medium tracking-wider">{generatedPromoCode}</span>
                        <div className="flex border-l border-cyber-cyan/25 pl-2 ml-2 text-cyber-cyan font-mono text-[10px] uppercase">
                          35% REVSHEAR
                        </div>
                      </div>
                    </div>

                    <div className="text-xs space-y-1">
                      <span className="text-gray-500 font-mono text-[9px] uppercase tracking-widest">PERSONAL REFERRAL LINK:</span>
                      <div className="bg-slate-900 border border-cyber-cyan/25 rounded p-2 flex items-center justify-between">
                        <span className="text-cyber-cyan font-mono truncate mr-2 select-all">{liveReferralLink}</span>
                        <button 
                          onClick={() => copyToClipboard(liveReferralLink)} 
                          className="hover:scale-110 active:scale-90 text-cyber-cyan transition-all"
                          title="Copy Link String"
                        >
                          {copiedLink ? <CheckCircle2 className="w-4 h-4 text-[#10b981]" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-cyber-cyan/5 border border-cyber-cyan/15 rounded p-3 text-xs leading-relaxed text-gray-400">
                    <p className="font-sans">
                      <span className="text-white font-bold">What happens next?</span> Our global affiliate managers will review your application link configuration and activate your high-tier 45% matrix inside 12 hours. We will contact your Telegram handle <span className="text-cyber-cyan font-mono font-bold">{formData.contactId}</span> immediately for verified access.
                    </p>
                  </div>

                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="w-full py-2 bg-slate-900 hover:bg-cyber-cyan/10 border border-cyber-cyan/20 text-gray-400 hover:text-white font-mono text-xs uppercase tracking-wider rounded transition-all"
                  >
                    Reset Portal Form
                  </button>
                </div>
              )}
            </div>

          </section>

        </main>

        {/* BOTTOM METRICS HIGHLIGHT ROW */}
        <section className="bg-gradient-to-r from-cyber-dark/40 to-[#0e142a] border border-cyber-cyan/15 rounded-xl p-8 mb-16 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
                <Shield className="w-5 h-5 text-cyber-cyan" />
                <h4 className="font-bold text-white uppercase tracking-wider text-sm">SECURITY MATRIX</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Real-time automated transaction validation blocks multiple proxy registrations and tracking exploits. Safeguarded by dedicated partner fraud defenses.
              </p>
            </div>
            
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
                <Coins className="w-5 h-5 text-cyber-cyan" />
                <h4 className="font-bold text-white uppercase tracking-wider text-sm">LIQUID WEEKLY SETTLEMENTS</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Collect payouts cleanly in Bitcoin, USDT, or custom wire methods. Over €3.8M disbursed to date in high-performing agency yields.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
                <Globe className="w-5 h-5 text-cyber-cyan" />
                <h4 className="font-bold text-white uppercase tracking-wider text-sm">GLOBAL GEO PENETRATION</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Fully translated landing pages optimized with smart currency processors cater deeply to local players across Germany, Brazil, Canada, and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION DISPLAY SECTOR */}
        <section id="faq" className="mb-16">
          <div className="text-center mb-10 max-w-xl mx-auto">
            <h3 className="text-2xl font-bold uppercase tracking-wider text-white">
              PARTNER KNOX DATABASE
            </h3>
            <p className="text-xs text-gray-400 font-mono mt-1">Frequently logged parameters & program mechanics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {PROGRAM_FAQ.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`border rounded-lg transition-all duration-300 ${
                    isOpen 
                      ? 'bg-cyber-dark/95 border-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.08)]' 
                      : 'bg-cyber-dark/55 border-cyber-cyan/10 hover:border-cyber-cyan/35'
                  }`}
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-sans focus:outline-none"
                  >
                    <span className="text-xs md:text-sm font-bold text-white tracking-wide uppercase">{faq.question}</span>
                    <span className="text-cyber-cyan transition-transform duration-200">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  
                  {isOpen && (
                    <div className="border-t border-cyber-cyan/10 p-5 pt-4 text-xs text-gray-400 leading-relaxed font-sans bg-black/20">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CYBER FOOTER AREA */}
        <footer className="border-t border-cyber-cyan/15 pt-8 pb-12 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-gray-500 gap-6">
          <div className="flex items-center gap-3">
            <span className="text-cyber-cyan tracking-widest font-bold uppercase">APEX PARTNERS DECK v4.1</span>
            <span>|</span>
            <span>© 2026 APEX ENTITIES CO.</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="#apex-main-deck" className="hover:text-cyber-cyan transition-colors">BACK TO TRANSMITTER</a>
            <a href="#brand-selection" className="hover:text-cyber-cyan transition-colors">BRANDS HUB</a>
            <a href="#calculator" className="hover:text-cyber-cyan transition-colors">ESTIMATOR DECK</a>
            <a href="#telemetry-toast" onClick={(e) => {e.preventDefault(); showNotification('💡 Secure direct support Telegram: @ApexPartners_Core');}} className="text-cyber-cyan font-bold hover:underline transition-all">TELEGRAM SUPPORT</a>
          </div>
        </footer>

      </div>
    </div>
  );
}
