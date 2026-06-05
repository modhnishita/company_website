"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
declare global {
  interface Window {
    botpressWebChat: any;
  }
}

export default function Home() {
  // Stats Carousel Slide State
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
  const checkMobile = () => setIsMobile(window.innerWidth < 768);
  checkMobile(); // Run once on mount
  window.addEventListener('resize', checkMobile);
  return () => window.removeEventListener('resize', checkMobile);
}, []);

useEffect(() => {
    const handleChatReady = () => {
      // Check if the Botpress instance is available on the window
      if (window.botpressWebChat) {
        
        // 1. Optional: Automatically open the chat window
        window.botpressWebChat.sendEvent({ type: 'show' });
        window.botpressWebChat.sendEvent({ type: 'toggle' });

        // 2. Trigger the automated greeting
        // Note: The specific event payload depends on your Botpress configuration
        window.botpressWebChat.sendPayload({
          type: 'text',
          text: 'Hi, how may I help you?',
        });
      }
    };

    // Poll until the bot is ready
    const interval = setInterval(() => {
      if (window.botpressWebChat) {
        handleChatReady();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const statsSlides = [
    {
      id: 0,
      stats: [
        { label: "Projects Completed", value: "50+", icon: "🎉" },
        { label: "Customers", value: "40+", icon: "👥" },
        { label: "Industry Served", value: "13+", icon: "⚙️" }
      ]
    },
    {
      id: 1,
      stats: [
        { label: "Customers", value: "40+", icon: "👥" },
        { label: "Industry Served", value: "13+", icon: "⚙️" },
        { label: "Countries", value: "4+", icon: "🌐" }
      ]
    }
  ];

  const businessElements = [
    { 
      title: "Artificial Intelligence",
      image: "/images/ai-security-compliance.png",
      alt: "AI neural networks passing through an ISO validation gateway",
    },
    { 
      title: "Autonomous Logistics",
      image: "/images/autonomous-logistics-nist.png",
      alt: "Autonomous drone logistics tracking platform overlaid with NIST security telemetry checks",
    },
    { 
      title: "Quantum Cryptography",
      image: "/images/quantum-cryptography-fips.png",
      alt: "Quantum crystalline hardware stack generating secure cryptographic validation tokens",
    },
    { 
      title: "Decentralized Finance",
      image: "/images/defi-compliance-soc.png",
      alt: "Decentralized ledger workspace processing block audits beneath a SOC compliance protocol filter",
    },
    { 
      title: "Predictive Analytics",
      image: "/images/predictive-analytics-dpdp.png",
      alt: "Global analytics node pipeline abstracting user metrics into compliant DPDP data tokens",
    },
    { 
      title: "Cloud Infrastructure",
      image: "/images/cloud-infrastructure-hipaa.png",
      alt: "Encrypted healthcare server grid visualizing strict perimeter access controls",
    }
  ];

  // Secure Business Enablers - 6 Pillars with design variations matching standard reference wheels
  const businessEnablers = [
    {
      step: "01",
      title: "Securing People",
      icon: "👥",
      description: "People are the biggest asset of any organization in terms of value and contribute more than any other business enabler.",
      badge: "IDENTITY & TRUST",
      borderColor: "hover:border-orange-500",
      badgeStyles: "bg-orange-50 text-orange-600 border-orange-200",
      circleBg: "bg-orange-500"
    },
    {
      step: "02",
      title: "Securing Processes",
      icon: "🔄",
      description: "Processes are the step-by-step guide that describes how things are done in the best possible way in the organization.",
      badge: "COMPLIANCE AUDIT",
      borderColor: "hover:border-amber-500",
      badgeStyles: "bg-amber-50 text-amber-600 border-amber-200",
      circleBg: "bg-amber-500"
    },
    {
      step: "03",
      title: "Securing Technology",
      icon: "💻",
      description: "Automating the processes and the mundane, repetitive work helps the business enhance overall baseline outcome scales.",
      badge: "PERIMETER SHIELD",
      borderColor: "hover:border-green-500",
      badgeStyles: "bg-green-50 text-green-600 border-green-200",
      circleBg: "bg-green-500"
    },
    {
      step: "04",
      title: "Securing Things",
      icon: "🌐",
      description: "The objects, tools, or sensors which aid in automating processes and get rid of repetitive structural workloads safely.",
      badge: "EDGE SECURITY",
      borderColor: "hover:border-teal-500",
      badgeStyles: "bg-teal-50 text-teal-600 border-teal-200",
      circleBg: "bg-teal-500"
    },
    {
      step: "05",
      title: "Securing Data",
      icon: "📊",
      description: "The information and the intelligence derived from the efforts of your people to make the underlying operations automatic.",
      badge: "DATA PRIVACY",
      borderColor: "hover:border-blue-500",
      badgeStyles: "bg-blue-50 text-blue-600 border-blue-200",
      circleBg: "bg-blue-500"
    },
    {
      step: "06",
      title: "Securing Operation",
      icon: "⚙️",
      description: "Securing operations ensures integrity, confidentiality, and availability of information assets requiring continuous vigilance.",
      badge: "RESILIENCE SHIELD",
      borderColor: "hover:border-indigo-500",
      badgeStyles: "bg-indigo-50 text-indigo-600 border-indigo-200",
      circleBg: "bg-indigo-500"
    }
  ];

  const coreServices = [
    {
      title: "Cybersecurity Audits",
      description: "Comprehensive standard assessments checking deep infrastructural vulnerabilities, internal compliance loops, and perimeter weak points.",
      icon: "🔍",
      tag: "Audit & Risk"
    },
    {
      title: "Managed Threat Detection",
      description: "24/7 endpoint telemetry filtering paired with active network layer isolation to catch runtime operational anomalies instantly.",
      icon: "🛡️",
      tag: "Active Guard"
    },
    {
      title: "Regulatory Compliance Mapping",
      description: "Automated blueprint structuring ensuring system compliance with ISO 27001, SOC2, HIPAA, NIST, and local DPDP mandates.",
      icon: "⚖️",
      tag: "Frameworks"
    },
    {
      title: "Cloud Ecosystem Hardening",
      description: "Injecting multi-tenant perimeter controls and deep tokenized database encryption pipelines directly into native AWS/Azure maps.",
      icon: "☁️",
      tag: "Cloud DevSecOps"
    },
    {
      title: "Zero-Trust Identity Vaults",
      description: "Deploying high-frequency cryptographic authentication mechanisms to anchor human operations safely inside complex access flows.",
      icon: "🔑",
      tag: "IAM Infrastructure"
    },
    {
      title: "Incident Response Playbooks",
      description: "Algorithmic blueprint strategies configured to mitigate active system takeovers, contain node data leakage, and speed disaster recovery.",
      icon: "🚨",
      tag: "Rapid Recovery"
    }
  ];

  const domainsList = [
    "FinTech & DeFi", "Healthcare & HIPAA", "Autonomous Logistics", 
    "Quantum Cryptography", "AI & Machine Learning", "Enterprise Cloud Grid",
    "Government & NIST Architecture", "E-Commerce Core Logistics"
  ];

  const companiesList = [
    { name: "Alpha Cybernetics", logo: "🚀" },
    { name: "Apex Logistics", logo: "📦" },
    { name: "Quantum Ledger Inc", logo: "💎" },
    { name: "MedVanguard Health", logo: "🏥" },
    { name: "NeuralStream AI", logo: "🧠" },
    { name: "Vortex Banking", logo: "🏦" }
  ];

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = React.useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-emerald-600 selection:text-white overflow-x-hidden">
      
      {/* Dynamic Keyframes & Native Non-Standard Mask Fixing Protocols */}
      <style jsx global>{`
        @keyframes marquee-left-side {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right-side {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes marquee-up-side {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes marquee-down-side {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        @keyframes statsSlideFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes statsBoxPop {
          0% { opacity: 0; transform: translateY(30px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-stats-fade {
          animation: statsSlideFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .animate-box-pop-1 {
          animation: statsBoxPop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: 0.1s;
        }
        .animate-box-pop-2 {
          animation: statsBoxPop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: 0.25s;
        }
        .animate-box-pop-3 {
          animation: statsBoxPop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: 0.4s;
        }
        .animate-stream-left {
          display: flex;
          flex-direction: column;
          height: max-content;
          animation: marquee-up-side 30s linear infinite;
        }
        .animate-stream-right {
          display: flex;
          flex-direction: column;
          height: max-content;
          animation: marquee-down-side 30s linear infinite;
        }
        
        /* Fixed TypeScript Object Literal Style Errors via Standard Classes */
        .mask-stream-fading {
          mask-image: linear-gradient(to bottom, transparent, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, transparent, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent);
        }
        .mask-marquee-horizontal {
          mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
        }

        @media (min-width: 1280px) {
          .animate-stream-left {
            flex-direction: row;
            width: max-content;
            height: auto;
            animation: marquee-left-side 45s linear infinite;
          }
          .animate-stream-right {
            flex-direction: row;
            width: max-content;
            height: auto;
            animation: marquee-right-side 45s linear infinite;
          }
        }
        .animate-stream-left:hover, .animate-stream-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* --- NAVBAR --- */}
      <header className="w-full bg-slate-950 border-b-2 border-slate-900 sticky top-0 z-50 px-6 sm:px-10 lg:px-20 py-4 lg:py-5 flex items-center justify-between">
        {/* Logo Branding Block */}
        <div className="flex flex-col items-start group cursor-pointer">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="SecureKal Logo" 
              className="h-10 sm:h-12 w-auto aspect-[4/5] object-contain transform group-hover:rotate-12 transition-transform duration-300" 
            />
            <span className="text-xl sm:text-2xl lg:text-3xl font-black tracking-wider text-white">
              SECUREKAL
            </span>
          </div>
          <span className="text-[10px] sm:text-xs text-slate-500 font-bold tracking-widest mt-0.5 uppercase">
            Safeguarding Tomorrow&apos;s Business
          </span>
        </div>

        {/* Desktop & Laptop Navigation Matrix */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-md lg:text-base font-bold text-slate-300">
          <a href="/" className="text-emerald-400 border-b-2 border-emerald-500 pb-1.5 transition-all">Home</a>
          
          {/* Services Dropdown Trigger Block */}
          <div className="relative group/nav py-2">
            <a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 pb-1">
              Services
              <svg className="w-4 h-4 transition-transform duration-300 group-hover/nav:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            {/* Dropdown Menu Container (White Background Variant) */}
            <div className="absolute left-0 top-full w-64 bg-white border border-slate-200 rounded-b-xl shadow-xl opacity-0 scale-95 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:scale-100 group-hover/nav:pointer-events-auto transition-all duration-200 origin-top-left overflow-hidden z-50">
              <div className="flex flex-col py-2">
                <a href="/services/securing-people" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing People</a>
                <a href="#" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing Process</a>
                <a href="#" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing Technology</a>
                <a href="#" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing Things</a>
                <a href="#" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing Data</a>
                <a href="#" className="px-6 py-3.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-colors duration-200">Securing Operation</a>
              </div>
            </div>
          </div>

          <a href="#" className="hover:text-emerald-400 transition-colors">Blog</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Contact</a>
          <a href="#" className="bg-blue-600 text-white font-extrabold text-sm lg:text-base px-6 py-3 rounded-full hover:bg-emerald-600 transition-colors shadow-md duration-300 transform hover:-translate-y-0.5">
            Work With Us
          </a>
        </nav>

        {/* Mobile & Tablet Interactive Menu Button */}
        <div className="flex md:hidden items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            aria-label="Toggle Navigation Menu"
            className="p-1 rounded-lg text-emerald-500 hover:bg-slate-900 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 relative z-50"
          >
            {isMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Panel Drawer Container */}
        <div className={`fixed inset-x-0 top-[60px] sm:top-[76px] bottom-0 bg-slate-950 border-t border-slate-900 z-40 md:hidden flex flex-col p-6 overflow-y-auto transition-all duration-300 transform ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
          <nav className="flex flex-col gap-6 text-xl font-bold text-slate-300">
            <a href="#" onClick={() => setIsMenuOpen(false)} className="text-emerald-400 transition-colors py-2 border-b border-slate-900">Home</a>
            
            {/* Mobile Accordion block for Services submenus */}
            <div className="flex flex-col">
              <button 
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="flex items-center justify-between text-left transition-colors hover:text-emerald-400 py-2 border-b border-slate-900 w-full"
              >
                <span>Services</span>
                <svg className={`w-5 h-5 transition-transform duration-300 text-slate-500 ${isMobileServicesOpen ? 'rotate-180 text-emerald-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Slide-down Accordion Body Container */}
              <div className={`flex flex-col pl-4 gap-4 overflow-hidden transition-all duration-300 ${isMobileServicesOpen ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                <a href="/services/securing-people" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing People</a>
                <a href="#" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing Process</a>
                <a href="#" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing Technology</a>
                <a href="#" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing Things</a>
                <a href="#" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing Data</a>
                <a href="#" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-400 hover:text-emerald-400 transition-colors">Securing Operation</a>
              </div>
            </div>

            <a href="#" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald-400 transition-colors py-2 border-b border-slate-900">Blog</a>
            <a href="#" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald-400 transition-colors py-2 border-b border-slate-900">Contact</a>
            
            <div className="pt-4 mt-auto">
              <a href="#" onClick={() => setIsMenuOpen(false)} className="block text-center bg-blue-600 text-white font-extrabold text-base px-6 py-4 rounded-full hover:bg-emerald-600 transition-colors shadow-md duration-300">
                Work With Us
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* --- HERO / MAIN SECTION --- */}
      <main className="relative w-full flex flex-col xl:flex-row items-center justify-center bg-slate-950 border-b border-slate-900 overflow-hidden py-8 xl:py-12 px-4 min-h-[calc(100vh-92px)]">
        <div className="absolute inset-y-0 left-0 w-1/4 bg-blue-900/10 -z-20 blur-3xl pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-1/4 bg-emerald-900/5 -z-20 blur-3xl pointer-events-none" />

        <div className="w-full max-w-[1750px] flex flex-col xl:flex-row items-center justify-between gap-6 xl:gap-4 relative">
          
          {/* LEFT CHANNEL */}
          <div className="w-full xl:flex-1 h-[240px] sm:h-[300px] xl:h-[460px] overflow-hidden pointer-events-auto select-none opacity-[0.92] hover:opacity-100 transition-opacity duration-300 mask-stream-fading">
            <div className="animate-stream-left py-2 xl:py-4">
              {[...businessElements, ...businessElements].map((item, index) => (
                <div key={`left-${index}`} className="w-[280px] h-[220px] sm:w-[340px] sm:h-[280px] xl:w-[400px] xl:h-[390px] mx-auto my-3 xl:mx-5 xl:my-0 rounded-2xl bg-white border-2 border-emerald-500 shadow-[0_15px_35px_-15px_rgba(16,185,129,0.15)] overflow-hidden hover:border-emerald-400 group transition-all duration-300 shrink-0 p-3 xl:p-4 flex flex-col gap-2 xl:gap-3">
                  <div className="w-full flex-1 relative overflow-hidden rounded-xl bg-slate-100">
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500 text-xs">Asset Loading Soon</div>
                  </div>
                  <div className="text-center py-0.5">
                    <h3 className="text-xs sm:text-sm xl:text-md font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CENTERPIECE */}
          <div className="relative z-20 shrink-0 w-full max-w-sm sm:max-w-md xl:max-w-sm mx-auto xl:mx-4 my-4 xl:my-0">
            <div className="w-full min-h-[300px] sm:min-h-[380px] xl:min-h-[430px] rounded-3xl bg-white border-4 border-emerald-500 shadow-[0_30px_90px_-10px_rgba(0,0,0,0.85)] flex flex-col justify-between p-6 sm:p-8 relative overflow-hidden group/center">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <div className="h-px bg-slate-200 flex-1 ml-2" />
              </div>
              
              <div className="py-2 text-center flex-1 flex flex-col justify-center items-center space-y-6 sm:space-y-8">
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none uppercase space-y-2 sm:space-y-3">
                  <div>Safeguarding</div>
                  <div className="text-blue-600">Tomorrow&apos;s</div>
                  <div><span className="text-emerald-600 border-b-4 border-emerald-500 pb-1 inline-block">Business</span></div>
                </h1>

                <button className="w-full max-w-[240px] bg-slate-950 text-white font-black text-xs sm:text-sm uppercase tracking-wider py-3 px-6 rounded-xl hover:bg-emerald-600 transition-all duration-300 shadow-md flex items-center justify-center gap-2 group/btn active:scale-95 border border-transparent">
                  Discover Solutions
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-center text-[9px] sm:text-[10px] font-mono font-bold tracking-widest text-slate-400 border-t border-slate-100 pt-4 sm:pt-6 mt-2 gap-3 w-full">
                <span>SECUREKAL FRAMEWORK</span>
                <span className="text-emerald-500">•</span>
                <span>EST. 2026</span>
              </div>
            </div>
          </div>

          {/* RIGHT CHANNEL */}
          <div className="w-full xl:flex-1 h-[240px] sm:h-[300px] xl:h-[460px] overflow-hidden pointer-events-auto select-none opacity-[0.92] hover:opacity-100 transition-opacity duration-300 mask-stream-fading">
            <div className="animate-stream-right py-2 xl:py-4">
              {[...businessElements, ...businessElements].map((item, index) => (
                <div key={`right-${index}`} className="w-[280px] h-[220px] sm:w-[340px] sm:h-[280px] xl:w-[400px] xl:h-[390px] mx-auto my-3 xl:mx-5 xl:my-0 rounded-2xl bg-white border-2 border-emerald-500 shadow-[0_15px_35px_-15px_rgba(16,185,129,0.15)] overflow-hidden hover:border-emerald-400 group transition-all duration-300 shrink-0 p-3 xl:p-4 flex flex-col gap-2 xl:gap-3">
                  <div className="w-full flex-1 relative overflow-hidden rounded-xl bg-slate-100">
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500 text-xs">Asset Loading Soon</div>
                  </div>
                  <div className="text-center py-0.5">
                    <h3 className="text-xs sm:text-sm xl:text-md font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* --- SECTION: ABOUT SECUREKAL & STATISTICS --- */}
      <section className="w-full bg-white text-slate-900 py-12 sm:py-20 px-4 sm:px-6 lg:px-16 border-b border-slate-200">
        <div className="max-w-[1750px] mx-auto flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-16">
          <div className="flex-1 space-y-6 flex flex-col justify-center">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
                About <span className="text-emerald-600 font-extrabold">Secure<span className="text-slate-950">kal</span></span>.
              </h2>
              <p className="text-md sm:text-lg font-bold text-emerald-600 tracking-wide">
                (Formerly Trans ConST)
              </p>
            </div>
            
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium max-w-2xl">
              We are a One Stop Company, based out of Mumbai, India, offering services and solutions 
              aimed to secure, safeguard, protect and manage your Digital Landscape and Business 
              Enablers – People, Process, Technology, Data and Things, thereby enabling and empowering 
              you to Build Digital Trust among your Customers.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 font-bold shrink-0 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white">
                  🛡️
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-950 uppercase tracking-wider">Securing Businesses</h4>
                  <p className="text-sm font-medium text-slate-500">for over <span className="text-slate-950 font-bold">5 years</span>.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col md:flex-row items-stretch justify-center gap-6">
            <div className="flex-1 flex flex-col gap-6">
              <div className="animate-box-pop-1 h-48 sm:h-64 rounded-2xl bg-blue-600 relative overflow-hidden shadow-lg p-6 sm:p-8 flex flex-col justify-end text-white group hover:bg-blue-700 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/30 cursor-pointer">
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-3xl sm:text-4xl opacity-20 transition-all">🏢</div>
                <div className="text-4xl sm:text-5xl font-black tracking-tight mb-1 sm:mb-2">40+</div>
                <h3 className="text-md sm:text-lg font-black uppercase tracking-tight">Brands Served</h3>
                <p className="text-[11px] sm:text-xs text-blue-100 font-medium mt-1">Providing infrastructure threat mitigation for market leaders across industries.</p>
              </div>

              <div className="animate-box-pop-2 h-48 sm:h-64 rounded-2xl bg-slate-950 relative overflow-hidden shadow-lg p-6 sm:p-8 flex flex-col justify-end text-white group hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer border border-transparent hover:border-emerald-500/30">
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-3xl sm:text-4xl opacity-20 transition-all">🌐</div>
                <div className="text-4xl sm:text-5xl font-black tracking-tight mb-1 sm:mb-2 text-white group-hover:text-emerald-400 transition-colors">13+</div>
                <h3 className="text-md sm:text-lg font-black uppercase tracking-tight">Domains Served</h3>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1">Comprehensive audit perimeters extending over unique structural technological frameworks.</p>
              </div>
            </div>

            <div className="animate-box-pop-3 flex-1 min-h-[320px] sm:min-h-[350px] bg-slate-900 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative text-white border border-slate-800 group/carousel overflow-hidden">
              <button 
                onClick={() => setActiveSlide((prev) => (prev === 0 ? statsSlides.length - 1 : prev - 1))}
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all z-10"
                aria-label="Previous slide"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div key={activeSlide} className="flex-1 flex flex-col justify-center gap-6 sm:gap-8 py-4 px-4 sm:px-6 animate-stats-fade">
                {statsSlides[activeSlide].stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-4 sm:gap-5 group/item cursor-pointer">
                    <span className="text-xl sm:text-2xl bg-slate-800 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border border-slate-700/50 shrink-0">
                      {stat.icon}
                    </span>
                    <div>
                      <div className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover/item:text-emerald-400 transition-colors">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setActiveSlide((prev) => (prev === statsSlides.length - 1 ? 0 : prev + 1))}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all z-10"
                aria-label="Next slide"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* --- BRAND AND LOGO MARQUEES --- */}
        <div className="max-w-[1750px] mx-auto mt-6 p-6 sm:p-8 bg-slate-900 rounded-3xl space-y-6 overflow-hidden select-none border border-slate-800 shadow-xl">
          <div className="relative w-full overflow-hidden mask-marquee-horizontal">
            <div className="flex w-max gap-4 py-1 animate-[marquee-left-side_35s_linear_infinite] hover:[animation-play-state:paused]">
              {Array(3).fill(domainsList).flat().map((domain, index) => (
                <div key={`domain-${index}`} className="px-5 py-3 bg-white border-2 border-emerald-500 rounded-xl text-slate-900 text-xs sm:text-sm font-extrabold uppercase tracking-wider whitespace-nowrap shadow-md shrink-0">
                  ⚡ {domain}
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden mask-marquee-horizontal">
            <div className="flex w-max gap-4 py-1 animate-[marquee-right-side_35s_linear_infinite] hover:[animation-play-state:paused]">
              {Array(3).fill(companiesList).flat().map((company, index) => (
                <div key={`company-${index}`} className="flex items-center gap-3 px-6 py-3 bg-white border-2 border-emerald-500 rounded-xl text-slate-900 whitespace-nowrap shadow-md shrink-0">
                  <span className="text-lg sm:text-xl bg-slate-100 p-1 rounded-md border border-slate-200 flex items-center justify-center">{company.logo}</span>
                  <span className="text-xs sm:text-sm font-black tracking-tight uppercase text-slate-950">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: WHY CHOOSE US (DESIGN BASED ON image_0c8e21.png) --- */}
      <section className="w-full bg-white text-slate-900 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-16 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: "Why Choose Us" Branding Header & Question Mark Concept */}
            <div className="lg:col-span-5 flex flex-col justify-center items-start relative min-h-[220px] sm:min-h-[280px] lg:min-h-[400px] w-full">
              {/* Decorative subtle background gradient blur matching overall theme */}
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
              
              <div className="relative z-10 space-y-4 max-w-[75%] lg:max-w-full">
                <div className="font-mono text-xs tracking-widest text-emerald-600 font-black uppercase">
                  Value Proposition
                </div>
                <h2 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-none text-slate-950">
                  Why <br />
                  <span className="text-slate-950">
                    Choose Us
                  </span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base max-w-md font-semibold leading-relaxed pt-2">
                  Empowering modern enterprises with strategic digital resilience, architectural security excellence, and continuous optimization.
                </p>
              </div>

              {/* High-Opacity Heavy Stroke Bold Green Decorative Question Mark Spine reflecting image_0c8e21.png layout - Always Visible */}
              <div className="absolute right-2 sm:right-6 lg:right-0 top-1/2 -translate-y-1/2 opacity-70 pointer-events-none select-none z-0">
                <span className="font-black text-[16rem] sm:text-[22rem] lg:text-[28rem] leading-none text-emerald-600 select-none tracking-tighter block" style={{ WebkitTextStroke: '6px #047857' }}>?</span>
              </div>
            </div>

            {/* Right Column: The 4 Reasons Stack branching outwards */}
            <div className="lg:col-span-7 relative z-10">
              {/* Vertical timeline spine reflecting the structure from image_0c8e21.png */}
              <div className="absolute left-4 lg:left-0 top-4 bottom-4 w-1 bg-slate-950" />

              <div className="space-y-8 pl-12 lg:pl-10">
                
                {/* Reason 1 */}
                <div className="relative group transition-all duration-300">
                  {/* Geometric Branch Node Indicator */}
                  <div className="absolute -left-[47px] lg:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-slate-950 flex items-center justify-center transition-transform group-hover:scale-110 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-black text-emerald-600 tracking-wider uppercase block">01</span>
                    <h3 className="text-xl font-black text-slate-950 tracking-tight uppercase">Architectural Excellence</h3>
                    <p className="text-blue-950 text-sm sm:text-base font-semibold leading-relaxed max-w-2xl">
                      We craft security blueprints integrated directly into your core business mechanics, eliminating compliance gaps before they manifest.
                    </p>
                  </div>
                </div>

                {/* Reason 2 */}
                <div className="relative group transition-all duration-300">
                  {/* Geometric Branch Node Indicator */}
                  <div className="absolute -left-[47px] lg:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-slate-950 flex items-center justify-center transition-transform group-hover:scale-110 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-black text-emerald-600 tracking-wider uppercase block">Reason 02</span>
                    <h3 className="text-xl font-black text-slate-950 tracking-tight uppercase">Adaptive Intelligence</h3>
                    <p className="text-blue-950 text-sm sm:text-base font-semibold leading-relaxed max-w-2xl">
                      Dynamic defense posture maps that evolve continuously parallel to real-world vector shifting and architectural changes.
                    </p>
                  </div>
                </div>

                {/* Reason 3 */}
                <div className="relative group transition-all duration-300">
                  {/* Geometric Branch Node Indicator */}
                  <div className="absolute -left-[47px] lg:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-slate-950 flex items-center justify-center transition-transform group-hover:scale-110 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-black text-emerald-600 tracking-wider uppercase block">Reason 03</span>
                    <h3 className="text-xl font-black text-slate-950 tracking-tight uppercase">Proactive Trust Frameworks</h3>
                    <p className="text-blue-950 text-sm sm:text-base font-semibold leading-relaxed max-w-2xl">
                      Moving past static defenses into autonomous zero-trust ecosystems where identities, access, and protocols stay structurally pristine.
                    </p>
                  </div>
                </div>

                {/* Reason 4 */}
                <div className="relative group transition-all duration-300">
                  {/* Geometric Branch Node Indicator */}
                  <div className="absolute -left-[47px] lg:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-slate-950 flex items-center justify-center transition-transform group-hover:scale-110 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-black text-emerald-600 tracking-wider uppercase block">Reason 04</span>
                    <h3 className="text-xl font-black text-slate-950 tracking-tight uppercase">Unified Business Velocity</h3>
                    <p className="text-blue-950 text-sm sm:text-base font-semibold leading-relaxed max-w-2xl">
                      Security built to act as an operational accelerator, not a friction point, allowing your engineering tracks to deliver safely at speed.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

     {/* --- UPDATED SECTION: RESPONSIVE 6 STAGES CIRCULAR TO VERTICAL FLOWCHART SYSTEM --- */}
      <section className="w-full bg-slate-950 text-slate-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-16 border-b border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-600/5 blur-3xl rounded-full pointer-events-none -z-10" />
        
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-none">
              Secure Business Enablers <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
                as Services of Securekal
              </span>
            </h2>
          </div>

          {/* Core Adaptive Process Mapping Engine */}
          <div className="relative w-full flex items-center justify-center min-h-[450px] md:min-h-[780px] lg:min-h-[880px]">
            
            {/* =========================================================================
                A. TABLET & DESKTOP SCREEN RADIUS DISPLAY MAP (Visible on md viewports and up)
                ========================================================================= */}
            <div className="hidden md:block relative w-[680px] h-[680px] lg:w-[820px] lg:h-[820px] xl:w-[860px] xl:h-[860px] rounded-full border border-slate-800/40">
              
              {/* Central Core Branding Hub Centerpiece */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 lg:w-56 lg:h-56 rounded-full bg-slate-900 border-4 border-slate-800 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center p-6 text-center z-20">
                <div className="font-mono text-xs lg:text-sm tracking-widest text-emerald-400 font-black uppercase mb-2">
                  Securekal
                </div>
                <div className="text-lg lg:text-2xl font-black text-white leading-tight uppercase tracking-tight">
                  Services
                </div>
                <div className="w-12 h-1 bg-emerald-500 mt-3.5 rounded-full" />
              </div>

              {/* Radial Grid Placement Algorithm */}
              {businessEnablers.map((enabler, index) => {
                const targetAngle = (index * 60) - 90; 
                const targetRadius = typeof window !== 'undefined' && window.innerWidth < 1024 ? 295 : 365;
                
                return (
                  <div 
                    key={`radial-${index}`}
                    className="absolute top-1/2 left-1/2 select-text"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${targetAngle}deg) translate(${targetRadius}px) rotate(${-targetAngle}deg)`
                    }}
                  >
                    <div className={`w-[230px] lg:w-[265px] xl:w-[285px] min-h-[220px] lg:min-h-[250px] bg-white border border-slate-200 rounded-2xl p-5 lg:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.15)] flex flex-col justify-between transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(16,185,129,0.12)] ${enabler.borderColor}`}>
                      
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-3 w-full">
                          <div className="flex items-center gap-2">
                            <span className="text-xl filter drop-shadow-sm">{enabler.icon}</span>
                            <h3 className="text-base lg:text-lg font-black text-slate-950 tracking-tight leading-tight break-words">
                              {enabler.title}
                            </h3>
                          </div>
                          <div className={`w-8 h-8 rounded-full ${enabler.circleBg} flex items-center justify-center font-mono text-xs font-black text-white shrink-0 shadow-sm`}>
                            {enabler.step}
                          </div>
                        </div>

                        <div className={`inline-block text-[9px] font-black tracking-wider border rounded px-1.5 py-0.5 uppercase mb-3 ${enabler.badgeStyles}`}>
                          {enabler.badge}
                        </div>

                        <p className="text-slate-600 text-xs lg:text-sm font-semibold leading-relaxed break-words">
                          {enabler.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-black text-slate-400 group-hover:text-slate-900 transition-colors uppercase tracking-wider w-full">
                        <span>Explore More</span>
                        <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* =========================================================================
                B. MOBILE SCREEN ADAPTIVE VERTICAL FLOWCHART (Replaces the basic stack)
                ========================================================================= */}
            <div className="block md:hidden w-full relative pl-8 pr-2 py-4">
              
              {/* The Vertical Flowchart Connecting Backbone Trunk */}
              <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-blue-500 to-indigo-500 opacity-60" />

              <div className="flex flex-col gap-10 w-full">
                {businessEnablers.map((enabler, index) => (
                  <div key={`flowchart-${index}`} className="relative w-full">
                    
                    {/* Flowchart Bullet Timeline Anchor Node */}
                    <div className={`absolute -left-[37px] top-6 w-5 h-5 rounded-full bg-slate-950 border-4 border-white shadow-md z-10 flex items-center justify-center`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${enabler.circleBg}`} />
                    </div>

                    {/* White Flowchart Card Block Context */}
                    <div className={`w-full bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.15)] flex flex-col justify-between min-h-[190px] relative ${enabler.borderColor}`}>
                      
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl filter drop-shadow-sm">{enabler.icon}</span>
                            <h3 className="text-lg font-black text-slate-950 tracking-tight">
                              {enabler.title}
                            </h3>
                          </div>
                          <div className={`w-9 h-9 rounded-full ${enabler.circleBg} flex items-center justify-center font-mono text-xs font-black text-white shrink-0 shadow-md`}>
                            {enabler.step}
                          </div>
                        </div>

                        <span className={`inline-block text-[10px] font-black tracking-wider border rounded px-2 py-0.5 uppercase mb-3 ${enabler.badgeStyles}`}>
                          {enabler.badge}
                        </span>

                        <p className="text-slate-600 text-sm font-semibold leading-relaxed break-words">
                          {enabler.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-wider">
                        <span>Explore Protocols</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>

                    {/* Vertical Directional Connecting Indicator Arrow (Hidden after the last item) */}
                    {index < businessEnablers.length - 1 && (
                      <div className="absolute -left-[33px] -bottom-[28px] text-emerald-400 opacity-80 animate-bounce">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- NEW SECTION: CLIENTS TESTIMONIALS (LAYOUT DESIGN BASED ON STRUCTURE IN image_0c1e3e.png, WITH VERBATIM TEXT CONTENT FROM image_0c2582.png AND image_0c254a.png) --- */}
      <section className="w-full bg-white text-slate-900 py-12 sm:py-16 px-4 sm:px-6 lg:px-16 border-b border-slate-100 relative overflow-hidden [perspective:1200px] group/testimonial-section">
        {/* Ambient Background Glow Grid for depth */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)] opacity-20" />
        
        <div className="max-w-[1200px] mx-auto relative z-10">
          
          {/* Compressed Header Wrapper Block */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 relative">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 uppercase">
              Client&apos;s <span className="text-emerald-600 relative inline-block">Testimonials<span className="absolute bottom-0 left-0 w-full h-[4px] bg-emerald-500 rounded-full animate-pulse" /></span>
            </h2>
            <p className="text-slate-500 text-xs font-mono tracking-widest uppercase mt-2">What our enterprise partners say</p>
          </div>

          {/* Testimonials Stack Container */}
          <div className="relative min-h-[380px] sm:min-h-[280px] md:min-h-[240px] w-full">
            
            {/* --- TESTIMONIAL 01 --- */}
            <div className="absolute inset-0 w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center [transform-style:preserve-3d] group-hover/testimonial-section:[transform:rotateX(1deg)_rotateY(-1deg)] transition-transform duration-500 pointer-events-none group-hover/testimonial-section:pointer-events-auto select-none animate-testimonial-fade-1 group-hover/testimonial-section:[animation-play-state:paused]">
              
              {/* Left Side: Client Visual Avatar & Name Hub */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center pt-1 [transform:translateZ(40px)]">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 opacity-20 blur-xl animate-spin-slow" />
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-50 border-4 border-slate-200/80 flex items-center justify-center text-slate-400 mb-4 shadow-lg relative z-10">
                    <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                </div>
                
                <h4 className="text-base font-black text-slate-950 tracking-tight uppercase leading-tight">
                  Mr. Sachin Mishra
                </h4>
                <p className="text-slate-500 text-xs font-semibold tracking-wide font-mono mt-1 px-4 max-w-sm leading-relaxed">
                  Head Legal and Company Secretary, <br />
                  <span className="text-slate-800 font-sans font-bold">Tata Consulting Engineers Limited</span>
                </p>
              </div>

              {/* Right Side: Speech Bubble Display Box */}
              <div className="md:col-span-8 relative bg-slate-50/90 backdrop-blur-sm border-[3px] border-emerald-600 rounded-[1.5rem] p-6 sm:p-8 md:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.04)] [transform:translateZ(60px)]">
                <div className="absolute inset-0 rounded-[1.5rem] bg-emerald-700/5 -z-10 [transform:translateZ(-10px)_translateY(6px)]" />
                <div className="hidden md:block absolute left-0 top-12 -translate-x-[13px] w-6 h-6 bg-slate-50 border-l-[3px] border-b-[3px] border-emerald-600 rotate-45" />

                <div className="flex flex-col sm:flex-row gap-4 items-start relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white border-2 border-emerald-100 flex items-center justify-center text-emerald-600 font-serif text-2xl font-black shrink-0 shadow-sm animate-bounce-subtle">
                    ”
                  </div>
                  <div className="w-full">
                    <p className="text-slate-800 text-sm sm:text-base lg:text-lg font-medium leading-relaxed italic tracking-wide">
                      &quot;Securekal (Formerly TransConST) Services and Technologies greatly stepped up our efforts in designing and implementing the Data Privacy Framework. Their competent set of skills and experiences were exactly what we needed.&quot;
                    </p>
                  </div>
                </div>
                <div className="absolute right-6 bottom-2 font-mono text-[5rem] sm:text-[6rem] font-black text-slate-200/40 select-none pointer-events-none leading-none tracking-tighter z-0">
                  01
                </div>
              </div>

            </div>

            {/* --- TESTIMONIAL 02 --- */}
            <div className="absolute inset-0 w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center [transform-style:preserve-3d] group-hover/testimonial-section:[transform:rotateX(1deg)_rotateY(-1deg)] transition-transform duration-500 pointer-events-none group-hover/testimonial-section:pointer-events-auto select-none animate-testimonial-fade-2 group-hover/testimonial-section:[animation-play-state:paused]">
              
              {/* Left Side: Client Visual Avatar & Name Hub */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center pt-1 [transform:translateZ(40px)]">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 opacity-20 blur-xl animate-spin-slow" />
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-50 border-4 border-slate-200/80 flex items-center justify-center text-slate-400 mb-4 shadow-lg relative z-10">
                    <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                </div>
                
                <h4 className="text-base font-black text-slate-950 tracking-tight uppercase leading-tight">
                  Mr. Girish Hadkar
                </h4>
                <p className="text-slate-500 text-xs font-semibold tracking-wide font-mono mt-1 px-4 max-w-sm leading-relaxed">
                  Vice President & Head IT, <br />
                  <span className="text-slate-800 font-sans font-bold">Tata Realty and Infrastructure Limited</span>
                </p>
              </div>

              {/* Right Side: Speech Bubble Display Box */}
              <div className="md:col-span-8 relative bg-slate-50/90 backdrop-blur-sm border-[3px] border-emerald-600 rounded-[1.5rem] p-6 sm:p-8 md:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.04)] [transform:translateZ(60px)]">
                <div className="absolute inset-0 rounded-[1.5rem] bg-emerald-700/5 -z-10 [transform:translateZ(-10px)_translateY(6px)]" />
                <div className="hidden md:block absolute left-0 top-12 -translate-x-[13px] w-6 h-6 bg-slate-50 border-l-[3px] border-b-[3px] border-emerald-600 rotate-45" />

                <div className="flex flex-col sm:flex-row gap-4 items-start relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white border-2 border-emerald-100 flex items-center justify-center text-emerald-600 font-serif text-2xl font-black shrink-0 shadow-sm animate-bounce-subtle">
                    ”
                  </div>
                  <div className="w-full">
                    <p className="text-slate-800 text-sm sm:text-base lg:text-lg font-medium leading-relaxed italic tracking-wide">
                      &quot;Securekal (Formerly TransConST) has played a key role in helping us strengthen our Information Security Profile. They have been a very able partner in this journey and bring a lot of value to the table through their subject matter expertise.&quot;
                    </p>
                  </div>
                </div>
                <div className="absolute right-6 bottom-2 font-mono text-[5rem] sm:text-[6rem] font-black text-slate-200/40 select-none pointer-events-none leading-none tracking-tighter z-0">
                  02
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Pure CSS Injection handling the timed loop cycles and native pause-on-hover actions */}
        <style>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes bounce-subtle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
          
          /* 10-second infinite loop timeline splitting visibility strictly between elements 50/50 */
          @keyframes fadeTimeline1 {
            0%, 45% { opacity: 1; transform: scale(1); pointer-events: auto; z-index: 20; }
            50%, 95% { opacity: 0; transform: scale(0.98); pointer-events: none; z-index: 0; }
            100% { opacity: 1; transform: scale(1); pointer-events: auto; z-index: 20; }
          }
          @keyframes fadeTimeline2 {
            0%, 45% { opacity: 0; transform: scale(0.98); pointer-events: none; z-index: 0; }
            50%, 95% { opacity: 1; transform: scale(1); pointer-events: auto; z-index: 20; }
            100% { opacity: 0; transform: scale(0.98); pointer-events: none; z-index: 0; }
          }

          .animate-spin-slow { animation: spin-slow 16s linear infinite; }
          .animate-bounce-subtle { animation: bounce-subtle 2.5s ease-in-out infinite; }
          
          .animate-testimonial-fade-1 {
            animation: fadeTimeline1 10s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
          .animate-testimonial-fade-2 {
            animation: fadeTimeline2 10s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
        `}</style>
      </section>

      {/* --- NEW SECTION: CONTACT US & LEAD CAPTURE FORM (LAYOUT DESIGN AND TEXT CONTENT BASED VERBATIM ON STRUCTURE IN image_0c0edc.png) --- */}
      {/* Reduced top padding significantly to compress whitespace between sections observed in image_0bb470.png */}
      <section className="w-full bg-white text-slate-900 pt-16 pb-24 sm:pb-32 px-4 sm:px-8 lg:px-16 relative overflow-hidden [perspective:1200px]">
        {/* Light-Grid Ambient Background Context for depth */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)] opacity-30" />
        
        {/* Decorative Soft Blurred Neon Blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative z-10">
          
          {/* Standardized Header Block (Matching Testimonial Style) */}
          <div className="text-center max-w-3xl mx-auto mb-16 relative">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a192f]">
              CONTACT <span className="text-emerald-600">US</span>
            </h2>
            <div className="w-24 h-[4px] bg-emerald-500 mx-auto mt-4 rounded-full animate-pulse" />
            <p className="text-slate-500 text-base sm:text-lg font-medium tracking-wide mt-4">
              Ready to secure your enterprise? Get in touch with our team today.
            </p>
          </div>

          {/* Enhanced Info Blocks Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 [transform-style:preserve-3d]">
            
            {/* Box 1: Call Us Info Hub */}
            <div className="bg-slate-50/80 backdrop-blur-md rounded-2xl p-8 border border-slate-200 flex flex-col items-center text-center transition-all duration-500 hover:shadow-[0_20px_40px_rgba(10,25,47,0.08)] hover:border-emerald-500/50 hover:-translate-y-2 group [transform:translateZ(20px)]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0a192f] to-[#1e3a8a] text-emerald-400 flex items-center justify-center mb-6 shadow-md transition-all duration-500 group-hover:rotate-[15deg] group-hover:text-white group-hover:from-emerald-600 group-hover:to-teal-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H13.5M10.5 22.5H13.5M19.5 4.5V19.5C19.5 20.3284 18.8284 21 18 21H6C5.17157 21 4.5 20.3284 4.5 19.5V4.5C4.5 3.67157 5.17157 3 6 3H18C18.8284 3 19.5 3.67157 19.5 4.5Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a192f] mb-2 tracking-wide">Call Us</h3>
              <p className="text-emerald-600 font-mono text-base sm:text-lg font-bold mb-6 tracking-widest">+91 8454 800 476</p>
              <a 
                href="tel:+918454800476"
                className="text-xs font-black tracking-widest text-[#0a192f] uppercase border-b-2 border-[#0a192f] pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-colors duration-300"
              >
                CALL NOW
              </a>
            </div>

            {/* Box 2: Office Address Hub (Featured Primary Element) */}
            <div className="bg-slate-50/90 rounded-2xl p-8 border-2 border-emerald-500 flex flex-col items-center text-center transition-all duration-500 hover:shadow-[0_25px_50px_rgba(4,120,87,0.1)] hover:-translate-y-2 group [transform:translateZ(40px)] shadow-md relative">
              <div className="absolute -top-3 right-6 bg-emerald-500 text-white text-[10px] font-black font-mono px-2.5 py-0.5 rounded-full tracking-widest uppercase shadow">
                HQ
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-emerald-600/20 transition-all duration-500 group-hover:scale-110">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5C15 12.1569 13.6569 13.5 12 13.5C10.3431 13.5 9 12.1569 9 10.5C9 8.84315 10.3431 7.5 12 7.5C13.6569 7.5 15 8.84315 15 10.5Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5C19.5 16.5 12 21.75 12 21.75C12 21.75 4.5 16.5 4.5 10.5C4.5 6.35786 7.85786 3 12 3C16.1421 3 19.5 6.35786 19.5 10.5Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a192f] mb-2 tracking-wide">Office Address</h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6 max-w-xs font-sans">
                406, Sai Janak Classic,<br />
                Near Sudhir Phadke Flyover, Borivali West,<br />
                Mumbai, Maharashtra, India - 400103
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-black tracking-widest text-emerald-600 uppercase border-b-2 border-emerald-600 pb-1 hover:text-[#0a192f] hover:border-[#0a192f] transition-colors duration-300"
              >
                SEE MAP
              </a>
            </div>

            {/* Box 3: Email Hub */}
            <div className="bg-slate-50/80 backdrop-blur-md rounded-2xl p-8 border border-slate-200 flex flex-col items-center text-center transition-all duration-500 hover:shadow-[0_20px_40px_rgba(10,25,47,0.08)] hover:border-emerald-500/50 hover:-translate-y-2 group [transform:translateZ(20px)]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0a192f] to-[#1e3a8a] text-emerald-400 flex items-center justify-center mb-6 shadow-md transition-all duration-500 group-hover:rotate-[-15deg] group-hover:text-white group-hover:from-emerald-600 group-hover:to-teal-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a192f] mb-2 tracking-wide">Email</h3>
              <p className="text-emerald-600 font-mono text-base sm:text-lg font-bold mb-6 tracking-wide">contactus@securekal.com</p>
              <a 
                href="mailto:contactus@securekal.com"
                className="text-xs font-black tracking-widest text-[#0a192f] uppercase border-b-2 border-[#0a192f] pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-colors duration-300"
              >
                SAY HELLO
              </a>
            </div>

          </div>

          {/* Lead Capture Form Section */}
          <div className="max-w-4xl mx-auto bg-slate-50/60 rounded-[2.5rem] p-8 sm:p-12 border border-slate-200 shadow-xl backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[4px] bg-emerald-500" />
            
            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs font-bold text-slate-700 tracking-widest uppercase font-mono">Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="Enter your name"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 tracking-widest uppercase font-mono">Email</label>
                <div className="relative">
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="Enter your email"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="mobile" className="text-xs font-bold text-slate-700 tracking-widest uppercase font-mono">Mobile Number</label>
                <div className="relative">
                  <input 
                    type="tel" 
                    id="mobile" 
                    placeholder="Enter your Mobile Number"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="requirement" className="text-xs font-bold text-slate-700 tracking-widest uppercase font-mono">Select Requirement</label>
                <div className="relative">
                  <select 
                    id="requirement" 
                    defaultValue="Securing People"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer shadow-sm"
                  >
                    <option value="Securing People">Securing People</option>
                    <option value="Data Privacy Framework">Data Privacy Framework</option>
                    <option value="Cybersecurity Assessment">Cybersecurity Assessment</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 flex justify-center pt-6">
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-12 py-4 rounded-xl bg-[#0a192f] text-white text-sm font-black tracking-widest uppercase shadow-md hover:bg-emerald-600 active:scale-[0.98] transition-all duration-300 group"
                >
                  Send Message
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* --- CHATBOT FLOATING SUPPORT CONTROLLER --- */}
      <button 
          onClick={() => {
            // This command toggles the Botpress window visibility
            if (window.botpressWebChat) {
              window.botpressWebChat.sendEvent({ type: 'toggle' });
            } else {
              console.warn("Botpress Webchat is not yet loaded.");
            }
          }}
          aria-label="Open Chatbot Support"
          className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:bg-emerald-700 hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center justify-center border-4 border-white"
        >
          <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          
          <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none whitespace-nowrap">
            Chat with Assistant
          </span>
      </button>

      {/* --- NEW SECTION: FOOTER (UPDATED WITH SPECIFIC HEX COLOR FROM image_0baceb.png, LAYOUT BASED VERBATIM ON STRUCTURE IN image_0bb08f.png) --- */}
    <footer className="w-full bg-[#030712] text-slate-300 pt-16 pb-8 px-4 sm:px-6 lg:px-16 border-t border-slate-900 relative overflow-hidden">
      {/* Subtle grid overlay for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand & Info Column */}
          <div className="md:col-span-4 flex flex-col space-y-5">
            <div className="flex items-center space-x-2">
              {/* SECUREKAL Logo placeholder styled explicitly with high-contrast variants for ultra-dark navy backdrop */}
              <div className="flex items-center gap-3 font-black tracking-tight text-white text-xl uppercase">
                {/* Green box removed; image size increased to h-10 */}
                <img 
                  src="/logo.png" 
                  alt="SecureKal Logo" 
                  className="h-10 w-auto object-contain" 
                />
                <span>Securekal</span>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm font-normal leading-relaxed max-w-sm">
              We are One Stop Company, offering range of cyber security and data privacy services.
            </p>

            <div className="space-y-1.5 pt-2">
              <p className="text-sm font-medium text-slate-300">
                <span className="text-slate-500 font-mono mr-1">T.</span> +91 8454 800 476
              </p>
              <p className="text-sm font-medium text-slate-300">
                <span className="text-slate-500 font-mono mr-1">E.</span> contactus@securekal.com
              </p>
            </div>

            {/* Social Media Links Hub */}
            <div className="flex items-center gap-3 pt-1">
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Other Links Column 1 */}
          <div className="md:col-span-2 flex flex-col space-y-4">
            <h4 className="text-white text-base font-bold tracking-wide">Other Links</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-400">
              <li>
                <a href="/" className="hover:text-emerald-500 transition-colors duration-200">Home</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Blog</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h4 className="text-white text-base font-bold tracking-wide">Services</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-400">
              <li>
                <a href="/services/securing-people" className="hover:text-emerald-500 transition-colors duration-200">Securing People</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Securing Process</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Securing Technology</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Securing Things</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Securing Data</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Securing Operation</a>
              </li>
            </ul>
          </div>

          {/* Other Links Column 2 */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h4 className="text-white text-base font-bold tracking-wide">Other Links</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-400">
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500 transition-colors duration-200">Work With Us</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright & Meta Footer bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center pt-8 text-center text-xs text-slate-500 font-medium tracking-wide">
          <p>
            Copyright JTN Technologies Private Limited 2024. All rights reserved. Developed By{" "}
            <a href="#" className="text-slate-400 underline decoration-slate-700 underline-offset-4 hover:text-emerald-500 hover:decoration-emerald-500 transition-colors">
              R5 Design Hub
            </a>
          </p>
        </div>
      </div>
    </footer>

    </div>
  );
}