'use client';

import React, { useState, useEffect } from 'react';

export default function SecuringPeoplePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false); // State for button visibility
  // 1. Initialize with the value that matches your server-side CSS
const [translatePx, setTranslatePx] = useState(365); 

useEffect(() => {
  // 2. This only runs on the client after the component mounts
  const handleResize = () => {
    setTranslatePx(window.innerWidth < 768 ? 295 : 365);
  };
  
  handleResize(); // Set correct value immediately
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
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

  // Core Service Row Data Matrix
  const servicesList = [
    {
      id: '01',
      title: 'Physical Security',
      subtitle: 'PROPERTY • PEOPLE • ASSETS',
      description: 'Looking to improve your Physical Security Posture to protect your people, property and physical assets from the risk of physical damage and destructions.',
    },
    {
      id: '02',
      title: 'Awareness And Training',
      subtitle: 'HUMAN FIREWALL',
      description: 'Looking to strengthen your 1st line of defense — People against the cyberattacks and build an impenetrable human firewall for the digital assets.',
    },
    {
      id: '03',
      title: 'Awareness and Training for C-Suite',
      subtitle: 'EXECUTIVE PROGRAM',
      description: 'Looking to educate and improve the Cyber Security Quotient of your C-Suite to create a culture of information security first.',
    },
    { id: '04', title: 'Bespoke Modules', subtitle: 'CUSTOMIZED', description: 'Design, build, and deliver customized cyber security awareness and training content.' },
    { id: '05', title: 'Phishing Simulation', subtitle: 'TRANSPHISH', description: 'Test the effectiveness of your training program against real-world phishing dangers.' },
    { id: '06', title: 'Awareness Platform', subtitle: 'MANAGEMENT', description: 'Analyze your people’s Cyber Security Quotient and track training program performance.' },
  ];

  // Value Outcomes Data Matrix
  const valuesList = [
    { id: 'v.01', label: 'Stronger and Resilient Human Firewall' },
    { id: 'v.02', label: 'Reduction in Security Incidents and Breaches' },
    { id: 'v.03', label: 'Build a Secure and Risk Aware Culture' },
  ];
  useEffect(() => {
  const handleScroll = () => {
    // Check if the scroll position is greater than 300
    // Using document.documentElement.scrollTop for better cross-browser compatibility
    if (window.scrollY > 300 || document.documentElement.scrollTop > 300) {
      setShowBackToTop(true);
    } else {
      setShowBackToTop(false);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

  // Function to scroll smoothly back to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    
    <div className="w-full min-h-screen bg-white flex flex-col font-sans selection:bg-emerald-500 selection:text-white text-slate-900">
      
      {/* ================= HEADER BLOCK ================= */}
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
          <a href="/" className="hover:text-emerald-400 pb-1.5 transition-all">Home</a>
          
          {/* Services Dropdown Trigger Block */}
          <div className="relative group/nav py-2">
            <a href="#" className="text-emerald-400 transition-colors border-b-2 border-emerald-500 flex items-center gap-1.5 pb-1">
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
            <a href="/" onClick={() => setIsMenuOpen(false)} className="text-emerald-400 transition-colors py-2 border-b border-slate-900">Home</a>
            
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

      <main className="flex-1 w-full">
        {/* SECTION 1: HERO */}
        <section className="relative w-full bg-white px-6 sm:px-10 lg:px-20 py-20 lg:py-32 overflow-hidden">
          <div className="absolute right-0 top-0 opacity-5 select-none pointer-events-none">
            <h2 className="text-[200px] font-black uppercase leading-none">PEOPLE</h2>
          </div>
          <div className="relative z-10 max-w-4xl">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-950 tracking-tight">Securing <span className="text-emerald-600">People.</span></h1>
            <p className="text-lg sm:text-xl text-slate-600 mt-6 leading-relaxed">
              People are the biggest asset of any organization. Protecting and arming them with the latest security techniques is essential to ensure the success of the business.
            </p>
          </div>
        </section>

        {/* SECTION 2: VALUES */}
        <section className="w-full bg-slate-950 text-white py-20 px-6 sm:px-10 lg:px-20">
  <div className="max-w-7xl mx-auto">
    {/* Enhanced Heading Section */}
    <div className="max-w-2xl">
      <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Our Impact</span>
      <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Value Outcomes</h2>
      <p className="text-slate-400 text-lg">
        We transform security challenges into tangible business results. Here is the value we consistently deliver to our partners.
      </p>
    </div>

    {/* Value Cards */}
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      {valuesList.map((item) => (
        <div key={item.id} className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-all duration-300 group">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-emerald-500 font-mono font-black text-2xl">{item.id}</span>
            <div className="h-[2px] flex-grow bg-slate-800 group-hover:bg-emerald-500/50"></div>
          </div>
          <h3 className="text-xl font-bold mb-3">{item.label}</h3>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* SECTION 3: SERVICES */}
        <section className="w-full py-24 px-6 sm:px-10 lg:px-20 bg-slate-50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {servicesList.map((service) => (
              <div 
                key={service.id} 
                className="group flex flex-col items-center"
              >
                {/* Larger Circular Title Container */}
                <div className="w-48 h-48 rounded-full bg-white border-4 border-emerald-500 flex flex-col items-center justify-center text-center p-6 z-10 shadow-xl transition-transform group-hover:scale-105 duration-300">
                  <span className="text-emerald-700 font-black text-3xl mb-2">{service.id}</span>
                  <h3 className="text-xl font-extrabold text-slate-950 leading-snug">
                    {service.title}
                  </h3>
                </div>

                {/* Semi-circular Description Container */}
                <div className="w-full max-w-[320px] bg-white rounded-b-[120px] pt-16 pb-10 px-8 -mt-10 text-center flex flex-col items-center shadow-lg border-x border-b border-slate-100">
                  <p className="text-slate-700 text-base leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors shadow-md"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="w-full flex justify-center py-10 bg-white">
        <button 
          onClick={scrollToTop}
          aria-label="Back to Top"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white hover:bg-emerald-600 transition-colors shadow-lg"
        >
          <span>Back to Top</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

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

      {/* FOOTER */}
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