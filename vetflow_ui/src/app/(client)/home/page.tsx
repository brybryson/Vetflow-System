"use client";

import { useState, useEffect, useRef } from "react";
import { PawPrint, Heart, Stethoscope, Activity, Bone, Cat, Dog } from "lucide-react";
import InteractiveLottieCat from "@/components/InteractiveLottieCat";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [serviceType, setServiceType] = useState<"wellness" | "vaccine" | "urgent">("wellness");
  const [selectedDate, setSelectedDate] = useState<"Mon" | "Tue" | "Wed" | "Thu">("Mon");
  const [selectedTime, setSelectedTime] = useState<string>("09:30 AM");
  const [petName, setPetName] = useState<string>("");
  const [petType, setPetType] = useState<"dog" | "cat" | "bunny">("dog");
  const [bookingState, setBookingState] = useState<"idle" | "processing" | "confirmed">("idle");
  const [animationProgress, setAnimationProgress] = useState(0);
  const [currentYear, setCurrentYear] = useState<number>(2026);

  const metricsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    setCurrentYear(new Date().getFullYear());
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / 2000, 1);
      setAnimationProgress(progress);
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animationFrameId = window.requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleConfirmBooking = () => {
    setBookingState("processing");
    setTimeout(() => {
      setBookingState("confirmed");
      setTimeout(() => {
        setBookingState("idle");
      }, 2000);
    }, 1500);
  };

  const petsCountVal = Math.floor(animationProgress * 150000);
  const uptimeCountVal = Math.floor(animationProgress * 98);
  const recordsCountVal = (animationProgress * 2.4).toFixed(1);
  const satisfactionCountVal = (animationProgress * 4.9).toFixed(1);

  const displayPets = petsCountVal >= 1000 ? (petsCountVal / 1000).toFixed(0) + "k+" : petsCountVal;
  const displayUptime = uptimeCountVal + "%";
  const displayRecords = recordsCountVal + "M";
  const displaySatisfaction = satisfactionCountVal + "/5";

  return (
    <div className="bg-surface text-on-surface selection:bg-[#9cf2e8]/40 selection:text-primary font-sans antialiased min-h-screen">
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        rel="stylesheet"
      />

      {/* TopNavBar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-outline-variant/30 px-6 md:px-12 ${
          isScrolled ? "bg-white/95 shadow-md py-3" : "bg-white/70 backdrop-blur-xl py-5"
        }`}
      >
        <div className="flex justify-between items-center w-full max-w-[1280px] mx-auto h-12">
          <div className="text-2xl font-extrabold text-primary flex items-center gap-2 tracking-tight">
            <img
              src="/vetflow-logo.png"
              alt="VetFlow Logo"
              className="w-9 h-9 object-contain"
            />
            VetFlow
          </div>
          <div className="hidden lg:flex items-center gap-10">
            <button 
              onClick={() => scrollToSection("hero")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Dashboard
            </button>
            <button 
              onClick={() => scrollToSection("patients")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Patients
            </button>
            <button 
              onClick={() => scrollToSection("booking")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Booking
            </button>
            <button 
              onClick={() => scrollToSection("features")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Features
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.location.href = "/staff/login"}
              className="hidden sm:block text-on-surface-variant font-semibold text-sm hover:text-primary px-4 py-2 transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button className="bg-primary text-white font-bold text-sm px-7 py-3 rounded-full hover:bg-primary-container hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pb-0">
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[90vh] flex items-center pt-44 pb-40 overflow-hidden px-8 lg:px-12">
          {/* Ambient Background Gradient blobs & Classy Floating Icons */}
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          
          {/* Floating background elements */}
          <div className="absolute top-[15%] left-[4%] floater pointer-events-none opacity-[0.12]">
            <PawPrint className="w-16 h-16 text-primary" style={{ transform: "rotate(-15deg)" }} />
          </div>
          <div className="absolute top-[38%] left-[2%] floater-drift pointer-events-none opacity-[0.08]">
            <Cat className="w-20 h-20 text-primary" style={{ transform: "rotate(10deg)" }} />
          </div>
          <div className="absolute bottom-[22%] left-[6%] floater-reverse pointer-events-none opacity-[0.1]">
            <Bone className="w-14 h-14 text-tertiary" style={{ transform: "rotate(45deg)" }} />
          </div>
          
          <div className="absolute top-[18%] right-[10%] floater-reverse pointer-events-none opacity-[0.1]">
            <Dog className="w-20 h-20 text-secondary" style={{ transform: "rotate(-10deg)" }} />
          </div>
          <div className="absolute top-[42%] right-[5%] floater pointer-events-none opacity-[0.12]">
            <PawPrint className="w-14 h-14 text-primary" style={{ transform: "rotate(20deg)" }} />
          </div>
          <div className="absolute bottom-[25%] right-[12%] floater-drift pointer-events-none opacity-[0.12]">
            <Heart className="w-16 h-16 text-secondary" style={{ transform: "rotate(15deg)" }} />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center w-full">
            <div className="max-w-[840px] text-left w-full">
              <h1 className="text-6xl lg:text-[84px] font-extrabold mb-8 leading-[0.95] tracking-tighter">
                <span className="text-slate-900">Designed For</span>
                <br />
                <span className="text-primary whitespace-nowrap">Devoted Care.</span>
              </h1>
              <p className="text-lg text-on-surface-variant mb-12 max-w-xl leading-relaxed font-medium">
                Say goodbye to fragmented systems and admin exhaustion. VetFlow AI connects your records, calendars, and communications into one beautifully simple workspace.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <button className="group bg-primary text-white font-bold px-7 py-3.5 rounded-xl hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 hover:scale-105 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 text-sm whitespace-nowrap cursor-pointer">
                  <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform duration-300">calendar_today</span>
                  Book Appointment
                </button>
                <button className="group bg-white/50 backdrop-blur-md text-primary border-2 border-primary/10 font-bold px-7 py-3.5 rounded-xl hover:bg-white/90 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 hover:scale-105 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 text-sm whitespace-nowrap cursor-pointer">
                  <span className="material-symbols-outlined text-xl group-hover:scale-125 group-hover:text-primary transition-all duration-300">play_circle</span>
                  Watch Tour
                </button>
              </div>
            </div>
            
            <div className="relative hidden lg:block max-w-[480px] w-full mr-auto">
              {/* Classy offset shadows/background frames */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-primary/5 to-secondary/5 border border-primary/10 -rotate-2 scale-98 pointer-events-none" />
              <div className="absolute -inset-2 rounded-[2.2rem] bg-white/40 border border-primary/5 rotate-1 pointer-events-none" />
              
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] transform hover:scale-[1.02] transition-transform duration-700">
                <img
                  alt="Veterinary Clinic Hero"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=1000&auto=format&fit=crop&q=80"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl" />
              
              {/* Floating Vet Services Info Cards */}
              <div className="absolute -top-6 -left-12 z-20 bg-white/80 backdrop-blur-md px-5 py-4 rounded-[20px] shadow-2xl border border-white/40 flex items-center gap-4 hover:scale-105 transition-transform duration-300 pointer-events-auto group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-xl animate-pulse">health_and_safety</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary/70">Pet Health Plan</span>
                  <span className="text-sm font-black text-on-surface">Comprehensive Wellness</span>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 z-20 bg-primary text-white px-5 py-4 rounded-[20px] shadow-2xl flex items-center gap-4 hover:scale-105 transition-transform duration-300 pointer-events-auto group border border-white/10">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary transition-colors duration-300">
                  <span className="material-symbols-outlined text-xl">schedule</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/70">Clinic Booking</span>
                  <span className="text-sm font-black">24/7 Smart Scheduling</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compressed Metrics Bar */}
        <div ref={metricsRef} className="bg-primary text-white px-12 relative z-20 border-y border-white/5 shadow-2xl w-full py-24">
          <div className="max-w-[1280px] mx-auto flex flex-wrap justify-between items-center gap-8 md:gap-4">
            <div className="flex flex-col items-center gap-2 flex-1 justify-center md:border-r border-white/10 last:border-none px-4">
              <div className="font-black tracking-tighter text-6xl">{displayPets}</div>
              <div className="text-[10px] font-extrabold opacity-70 uppercase tracking-widest leading-tight text-center">
                Pets Treated
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 justify-center md:border-r border-white/10 last:border-none px-4">
              <div className="font-black tracking-tighter text-6xl">{displayUptime}</div>
              <div className="text-[10px] font-extrabold opacity-70 uppercase tracking-widest leading-tight text-center">
                Uptime Reliability
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 justify-center md:border-r border-white/10 last:border-none px-4">
              <div className="font-black tracking-tighter text-6xl">{displayRecords}</div>
              <div className="text-[10px] font-extrabold opacity-70 uppercase tracking-widest leading-tight text-center">
                Records Synced
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 justify-center px-4">
              <div className="font-black tracking-tighter text-6xl">{displaySatisfaction}</div>
              <div className="text-[10px] font-extrabold opacity-70 uppercase tracking-widest leading-tight text-center">
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>

        {/* Digital Health Record Section (Patient Intelligence) */}
        <section id="patients" className="px-12 relative overflow-hidden py-24">
          <div className="max-w-[1280px] mx-auto relative z-10">
            <div className="flex flex-col items-center text-center mb-24">
              <span className="text-secondary font-extrabold text-xs uppercase tracking-[0.3em] mb-4">
                Patient Intelligence
              </span>
              <h2 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">Your Pet's Digital Health Record</h2>
              <p className="text-on-surface-variant text-lg max-w-2xl font-medium leading-relaxed">
                A living profile that evolves with your companion. Access everything from puppy shots to senior care in one secure, intuitive vault.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              {/* Large Card */}
              <div className="md:col-span-8 bg-white/70 backdrop-blur-xl border border-outline-variant/35 rounded-4xl p-10 lg:p-16 flex flex-col lg:flex-row gap-12 items-center overflow-hidden relative shadow-2xl">
                <div className="flex-1">
                  <h3 className="text-3xl font-extrabold mb-6 tracking-tight">Holistic Patient Timelines</h3>
                  <p className="text-on-surface-variant mb-10 leading-relaxed font-medium">
                    Track medical events, surgical history, and behavioral notes with an interface designed for rapid clinical recall.
                  </p>
                  <ul className="space-y-5">
                    <li className="flex items-center gap-4 font-bold text-sm text-primary">
                      <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-full">
                        check
                      </span>
                      Automated vaccination alerts
                    </li>
                    <li className="flex items-center gap-4 font-bold text-sm text-primary">
                      <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-full">
                        check
                      </span>
                      Real-time weight trend analysis
                    </li>
                    <li className="flex items-center gap-4 font-bold text-sm text-primary">
                      <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-full">
                        check
                      </span>
                      Allergy &amp; intolerance tagging
                    </li>
                  </ul>
                </div>
                <div className="flex-1 w-full relative">
                  <div className="bg-white rounded-3xl shadow-2xl border border-outline-variant/20 p-8 max-w-sm mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-700">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined text-3xl">pets</span>
                      </div>
                      <div>
                        <div className="font-extrabold text-lg">Bailey</div>
                        <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
                          Golden Retriever • 3y 4m
                        </div>
                      </div>
                    </div>
                    <div className="space-y-5">
                      <div className="h-2.5 w-full bg-slate-200/50 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-3/4 rounded-full"></div>
                      </div>
                      <div className="p-4 bg-surface rounded-2xl flex justify-between items-center border border-outline-variant/10">
                        <span className="font-bold text-xs uppercase">Rabies Vax</span>
                        <span className="px-3 py-1 bg-primary text-white text-[10px] rounded-full uppercase font-extrabold tracking-wider">
                          Active
                        </span>
                      </div>
                      <div className="p-4 bg-error/5 rounded-2xl flex justify-between items-center border border-error/10">
                        <span className="font-bold text-xs text-error uppercase">Allergy: Penicillin</span>
                        <span className="material-symbols-outlined text-error text-xl">warning</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Vertical Card */}
              <div className="md:col-span-4 bg-primary text-white rounded-4xl p-12 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden relative group shadow-xl">
                <div className="absolute inset-0 bg-white/5 opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                    <span className="material-symbols-outlined text-4xl">medication</span>
                  </div>
                  <h3 className="text-3xl font-extrabold mb-6 leading-tight tracking-tight">Direct Rx Portal</h3>
                  <p className="text-white/80 font-medium leading-relaxed">
                    Refill prescriptions with a single click. VetFlow syncs directly with your clinic's pharmacy for zero-friction care.
                  </p>
                </div>
                <button className="relative z-10 mt-12 bg-white text-primary py-5 rounded-2xl font-extrabold hover:bg-secondary-container hover:text-white transition-all shadow-lg active:scale-95 cursor-pointer">
                  Request Refill
                </button>
              </div>
            </div>
            {/* Secondary Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
              <div className="bg-white/50 backdrop-blur-md border border-outline-variant/35 rounded-3xl p-10 hover:bg-white transition-all group shadow-md text-left">
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary text-3xl">lab_research</span>
                </div>
                <h4 className="text-xl font-extrabold mb-4">Lab Integration</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                  Direct lab result ingestion with automatic owner notification triggers and trends.
                </p>
              </div>
              <div className="bg-white/50 backdrop-blur-md border border-outline-variant/35 rounded-3xl p-10 hover:bg-white transition-all group shadow-md text-left">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">monitor_heart</span>
                </div>
                <h4 className="text-xl font-extrabold mb-4">Vital Monitoring</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                  Continuous health tracking via wearable integration for post-op recovery monitoring.
                </p>
              </div>
              <div className="bg-white/50 backdrop-blur-md border border-outline-variant/35 rounded-3xl p-10 hover:bg-white transition-all group shadow-md text-left">
                <div className="w-14 h-14 bg-tertiary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-tertiary text-3xl">share_reviews</span>
                </div>
                <h4 className="text-xl font-extrabold mb-4">Client Portal</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                  Empower owners to manage records and share history with referral specialists.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="px-6 sm:px-12 relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-[#f0f9f8] to-[#f7f9fb] z-10">
          {/* Subtle elegant backdrop layer */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
            {/* Left side elegant floaters */}
            <div className="absolute top-[12%] left-[6%] floater opacity-[0.06] rotate-[12deg]"><PawPrint className="w-10 h-10" /></div>
            <div className="absolute top-[35%] left-[8%] floater-drift opacity-[0.05] rotate-[-15deg] text-tertiary"><Heart className="w-9 h-9" /></div>
            <div className="absolute bottom-[15%] left-[5%] floater-reverse opacity-[0.06] rotate-[25deg] text-secondary"><Bone className="w-10 h-10" /></div>

            {/* Right side elegant floaters */}
            <div className="absolute top-[15%] right-[8%] floater-reverse opacity-[0.05] rotate-[-10deg] text-secondary"><Dog className="w-11 h-11" /></div>
            <div className="absolute top-[45%] right-[6%] floater opacity-[0.06] rotate-[20deg] text-primary"><Stethoscope className="w-10 h-10" /></div>
            <div className="absolute bottom-[18%] right-[5%] floater-drift opacity-[0.06] rotate-[-20deg] text-tertiary"><PawPrint className="w-10 h-10" /></div>
          </div>

          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
            <div className="text-left">
              <span className="text-primary font-extrabold text-xs uppercase tracking-[0.3em] mb-4 block">
                Self-Service Access
              </span>
              <h2 className="text-5xl lg:text-6xl font-extrabold mb-12 tracking-tighter leading-none text-slate-900">
                Seamless Appointment Booking
              </h2>
              <div className="space-y-12">
                <div className="flex gap-8 group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center transition-all group-hover:bg-primary group-hover:text-white shadow-sm">
                    <span className="material-symbols-outlined text-3xl">schedule</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xl mb-3 tracking-tight text-left text-slate-800">Real-Time Availability</h4>
                    <p className="text-on-surface-variant font-medium leading-relaxed text-left text-slate-600">
                      Browse open slots directly from the clinic's master calendar. No more phone tag or waiting for callbacks.
                    </p>
                  </div>
                </div>
                <div className="flex gap-8 group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-3xl bg-secondary/10 text-secondary flex items-center justify-center transition-all group-hover:bg-secondary group-hover:text-white shadow-sm">
                    <span className="material-symbols-outlined text-3xl">notifications_active</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xl mb-3 tracking-tight text-left text-slate-800">Automatic Reminders</h4>
                    <p className="text-on-surface-variant font-medium leading-relaxed text-left text-slate-600">
                      Multi-channel notifications via SMS, email, and app push to ensure you never miss a critical visit.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative w-full max-w-md mx-auto">
              {/* Sleek Minimalist Booking Card */}
              <div className="bg-white border border-primary/10 rounded-[32px] p-6 sm:p-8 shadow-xl relative z-10 hover:shadow-primary/5 transition-all duration-300 w-full">
                <div className="text-left mb-6">
                  <h4 className="text-lg font-black text-slate-800 tracking-tight mb-1">Book an Appointment</h4>
                  <p className="text-xs font-semibold text-slate-500">Provide details to start scheduling.</p>
                </div>
                
                <div className="text-left space-y-5">
                  {/* Pet Name input */}
                  <div>
                    <label className="block text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Pet Name</label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="e.g., Bailey"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-primary/20 rounded-xl text-xs font-bold py-3.5 px-4 focus:ring-4 focus:ring-primary/5 transition-all text-slate-700 outline-none placeholder:text-slate-400 font-sans"
                    />
                  </div>

                  {/* Pet Type select */}
                  <div>
                    <label className="block text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2.5">Pet Type</label>
                    <div className="flex gap-2">
                      {(["dog", "cat", "bunny"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPetType(type)}
                          className={`flex-1 py-3 px-4 rounded-xl border text-xs font-bold capitalize transition-all cursor-pointer select-none text-center ${
                            petType === type
                              ? "border-primary bg-primary/5 text-primary font-black shadow-sm"
                              : "border-slate-100 bg-white text-slate-600 hover:border-slate-200"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Service */}
                  <div>
                    <label className="block text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2.5">Service Needed</label>
                    <div className="space-y-3">
                      {[
                        { id: "wellness", name: "Wellness Exam", duration: "30m", icon: "health_and_safety", desc: "Routine health check & diagnostics" },
                        { id: "vaccine", name: "Vaccination", duration: "15m", icon: "vaccines", desc: "Core vaccines & booster updates" },
                        { id: "urgent", name: "Urgent Care", duration: "45m", icon: "healing", desc: "Same-day illness triage & care" }
                      ].map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setServiceType(service.id as any)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer select-none flex items-start gap-4 relative overflow-hidden group ${
                            serviceType === service.id
                              ? "border-primary bg-primary/5 shadow-md shadow-primary/5 scale-[1.01]"
                              : "border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:scale-[1.005]"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                            serviceType === service.id
                              ? "bg-primary text-white"
                              : "bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600"
                          }`}>
                            <span className="material-symbols-outlined text-xl">{service.icon}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className={`block font-extrabold text-xs mb-0.5 transition-colors ${
                              serviceType === service.id ? "text-slate-900" : "text-slate-700"
                            }`}>{service.name}</span>
                            <span className="block text-[10px] text-slate-400 leading-normal font-medium">{service.desc}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Confirm CTA */}
                  <div className="pt-2">
                    <button
                      onClick={handleConfirmBooking}
                      disabled={bookingState !== "idle"}
                      className={`w-full py-4.5 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer select-none text-center ${
                        bookingState === "idle"
                          ? "bg-primary text-white hover:bg-primary-container hover:shadow-xl active:scale-98"
                          : bookingState === "processing"
                          ? "bg-primary/80 text-white cursor-not-allowed"
                          : "bg-tertiary text-white shadow-lg shadow-tertiary/20 animate-pulse"
                      }`}
                    >
                      {bookingState === "idle" && "Proceed to Booking ➜"}
                      {bookingState === "processing" && "Opening Portal..."}
                      {bookingState === "confirmed" && "Redirecting... 🚀"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Redesigned Clinic Command Center Section */}
        <section id="features" className="px-12 bg-[#f0f4f4] relative overflow-hidden py-24">
          <div className="max-w-[1280px] mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row justify-between items-center mb-24 gap-12 text-center lg:text-left">
              <div className="max-w-2xl text-left">
                <span className="text-primary font-extrabold text-xs uppercase tracking-[0.4em] mb-6 block">
                  The OS Architecture
                </span>
                <h2 className="text-5xl lg:text-7xl font-extrabold mb-8 tracking-tighter leading-[1.1] text-on-surface">
                  Clinic Command Center
                </h2>
                <p className="text-xl font-medium text-on-surface-variant leading-relaxed max-w-xl">
                  A sophisticated hub engineered for high-precision veterinary management. Control your entire medical ecosystem from a single, high-performance interface.
                </p>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <button className="relative bg-white text-primary font-bold px-12 py-6 rounded-2xl hover:bg-primary hover:text-white transition-all flex items-center gap-3 shadow-xl cursor-pointer">
                  <span className="material-symbols-outlined font-bold">rocket_launch</span>
                  Explore Command Modules
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-left">
              {/* Inventory */}
              <div className="group bg-white/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-outline-variant/30 flex flex-col items-start relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform"></div>
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-3xl">inventory_2</span>
                </div>
                <h4 className="font-extrabold text-2xl mb-4 tracking-tight">Inventory Logic</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed mb-8">
                  Real-time batch tracking with predictive AI for auto-reordering and expiration prevention.
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Batch Sync
                  </span>
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Auto-Fill
                  </span>
                </div>
              </div>
              {/* Billing */}
              <div className="group bg-white/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-outline-variant/30 flex flex-col items-start lg:mt-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform"></div>
                <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
                </div>
                <h4 className="font-extrabold text-2xl mb-4 tracking-tight">Revenue Stream</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed mb-8">
                  Integrated payment processing and instant insurance claims with automated financial reporting.
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Claims Engine
                  </span>
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    FinOps
                  </span>
                </div>
              </div>
              {/* SOAP Notes */}
              <div className="group bg-white/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-outline-variant/30 flex flex-col items-start relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-tertiary/5 rounded-bl-full transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform"></div>
                <div className="w-16 h-16 bg-tertiary text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-3xl">description</span>
                </div>
                <h4 className="font-extrabold text-2xl mb-4 tracking-tight">Clinical SOAP</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed mb-8">
                  Ambient voice capture and AI-driven clinical summarization for rapid medical record drafting.
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Voice AI
                  </span>
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Auto-Tags
                  </span>
                </div>
              </div>
              {/* Team Analytics */}
              <div className="group bg-white/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-outline-variant/30 flex flex-col items-start lg:mt-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform"></div>
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-3xl">leaderboard</span>
                </div>
                <h4 className="font-extrabold text-2xl mb-4 tracking-tight">Team Intelligence</h4>
                <p className="text-sm font-medium text-on-surface-variant leading-relaxed mb-8">
                  Smart staff scheduling based on patient volume and real-time performance KPI dashboards.
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    KPI Hub
                  </span>
                  <span className="px-3 py-1 bg-surface-container text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Scheduling
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Revised Professional Footer */}
      <footer className="bg-on-surface text-white relative overflow-visible pb-12 pt-12 text-left">
        {/* Top Right Edge Corner Lottie Animation — Interactive Click Z Z Z */}
        <div className="absolute -top-24 sm:-top-40 right-2 sm:right-4 md:right-12 pointer-events-auto z-30 overflow-visible w-[180px] h-[180px] sm:w-[280px] sm:h-[280px]">
          <InteractiveLottieCat />
        </div>

        <div className="max-w-[1280px] mx-auto px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
            {/* Brand Column */}
            <div className="lg:col-span-6 space-y-4 max-w-md">
              <div className="text-3xl font-extrabold text-[#9cf2e8] flex items-center gap-3 tracking-tighter">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  pets
                </span>
                VetFlow<span className="text-white opacity-40">OS</span>
              </div>
              <p className="text-sm text-white/60 font-medium leading-relaxed">
                The digital foundation for modern veterinary practice. Harmonizing clinical excellence with operational precision.
              </p>
              <div className="flex items-center gap-4 pt-2">
                {/* Facebook */}
                <a
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                {/* Website */}
                <a
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                  href="https://vetflow.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Website"
                >
                  <span className="material-symbols-outlined text-white text-lg group-hover:scale-110 transition-transform">public</span>
                </a>
              </div>
            </div>

            {/* Quick Links Column - Platform */}
            <div className="lg:col-span-2 space-y-4">
              <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Platform</h5>
              <ul className="space-y-2.5">
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#hero">
                    Dashboard
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#patients">
                    Patients
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#booking">
                    Booking
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#features">
                    Features
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links Column - Support */}
            <div className="lg:col-span-2 space-y-4">
              <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Support</h5>
              <ul className="space-y-2.5">
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    Help Center
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    Clinical Guides
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links Column - Legal */}
            <div className="lg:col-span-2 space-y-4">
              <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Legal</h5>
              <ul className="space-y-2.5">
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    Terms of Use
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright row */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em]">
              © {currentYear} VetFlow Technologies Inc. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* FAB */}
      <button className="fixed bottom-10 right-10 bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center shadow-[0_12px_48px_-12px_rgba(0,92,85,0.6)] hover:scale-110 hover:-translate-y-2 active:scale-95 transition-all z-40 group cursor-pointer">
        <span className="material-symbols-outlined text-4xl">chat</span>
        <div className="absolute right-full mr-6 bg-white text-on-surface px-6 py-3 rounded-2xl text-sm font-extrabold opacity-0 translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none shadow-2xl border border-outline-variant/10 whitespace-nowrap">
          Need help? Chat with us
        </div>
      </button>
    </div>
  );
}
