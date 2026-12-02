"use client";

import { useState, useEffect, useRef } from "react";
import { PawPrint, Heart, Stethoscope, Bone, Cat, Dog } from "lucide-react";

interface EventItem {
  title: string;
  subtitle: string;
  desc: string;
  type: "primary" | "secondary" | "tertiary" | "info";
}

const TIME_SLOTS_MINUTES = [
  { time: "08:00 AM", minutes: 480 },
  { time: "08:30 AM", minutes: 510 },
  { time: "09:00 AM", minutes: 540 },
  { time: "09:30 AM", minutes: 570 },
  { time: "10:00 AM", minutes: 600 },
  { time: "10:30 AM", minutes: 630 },
  { time: "11:00 AM", minutes: 660 },
  { time: "11:30 AM", minutes: 690 },
  { time: "12:00 PM", minutes: 720 },
  { time: "12:30 PM", minutes: 750 },
  { time: "01:00 PM", minutes: 780 },
  { time: "01:30 PM", minutes: 810 },
  { time: "02:00 PM", minutes: 840 },
  { time: "02:30 PM", minutes: 870 },
  { time: "03:00 PM", minutes: 900 },
  { time: "03:30 PM", minutes: 930 },
  { time: "04:00 PM", minutes: 960 },
  { time: "04:30 PM", minutes: 990 },
  { time: "05:00 PM", minutes: 1020 }
];

const WEEKLY_EVENTS: Record<string, Record<string, EventItem>> = {
  Mon: {
    "08:00 AM": { title: "Surgical Rounds", subtitle: "OR-1 • Dr. Aris", desc: "Pre-op preparation for orthopedic procedures.", type: "primary" },
    "09:30 AM": { title: "General Outpatient", subtitle: "Exam A • Dr. Sarah", desc: "Routine wellness vaccinations (4 appointments).", type: "secondary" },
    "01:00 PM": { title: "Dental Cleanings", subtitle: "Exam B • Dr. Wong", desc: "Routine scaling and polishing procedures.", type: "tertiary" },
    "04:00 PM": { title: "Staff Handover", subtitle: "Staff Lounge", desc: "Reviewing active patient statuses for the night shift.", type: "info" }
  },
  Tue: {
    "09:30 AM": { title: "Emergency Triage", subtitle: "Triage Hub • Dr. Aris", desc: "Prioritizing urgent admissions and walk-ins.", type: "primary" },
    "11:00 AM": { title: "Radiology Review", subtitle: "Imaging • Dr. Wong", desc: "Analyzing diagnostic imaging scan results.", type: "tertiary" },
    "02:30 PM": { title: "Feline Health Seminar", subtitle: "Conference Hall", desc: "Owner education and nutritional consultation.", type: "info" }
  },
  Wed: {
    "08:00 AM": { title: "Surgical Rounds", subtitle: "OR-1 • Dr. Aris", desc: "Pre-op preparation for 3 cases.", type: "primary" },
    "09:30 AM": { title: "General Outpatient", subtitle: "Exam A • Dr. Sarah", desc: "Routine wellness vaccinations (4 appointments).", type: "secondary" },
    "11:00 AM": { title: "Specialist Consult", subtitle: "Imaging Center • Dr. Wong", desc: "Ultrasound review for internal diagnostics.", type: "tertiary" }
  },
  Thu: {
    "08:00 AM": { title: "Anesthesia Setup", subtitle: "OR-2 • Dr. Wong", desc: "Preparing anesthetics and monitoring equipment.", type: "tertiary" },
    "11:00 AM": { title: "Outpatient Checkups", subtitle: "Exam A • Dr. Sarah", desc: "General diagnostic checkups and treatments.", type: "secondary" },
    "01:00 PM": { title: "Senior Care Screenings", subtitle: "Exam B • Dr. Aris", desc: "Geriatric health checkups and bloodwork.", type: "primary" }
  },
  Fri: {
    "08:00 AM": { title: "Orthopedic Surgery", subtitle: "OR-1 • Dr. Aris", desc: "Cruciate ligament repair procedures.", type: "primary" },
    "11:00 AM": { title: "Vaccination Clinic", subtitle: "Lobby Annex", desc: "Core vaccines and health booklets updates.", type: "info" },
    "02:30 PM": { title: "Cardiac Ultrasound", subtitle: "Imaging • Dr. Wong", desc: "Ultrasound diagnostic review for internal health.", type: "tertiary" }
  },
  Sat: {
    "09:30 AM": { title: "Weekend Triage", subtitle: "Triage • Dr. Sarah", desc: "Urgent care consultations and assessments.", type: "secondary" },
    "04:00 PM": { title: "Monthly Inventory Audit", subtitle: "Pharmacy Hub", desc: "Full validation of medication stock levels.", type: "info" }
  },
  Sun: {} // Day Off
};

const PATIENTS = [
  {
    name: "Buddy",
    breed: "Golden Retriever",
    age: "4 years",
    photo: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600",
    status: "Stable",
    statusColor: "text-teal-700 border-teal-100/30 bg-white/90",
    icon: "vaccines",
    note: "Rabies due: 22 Oct"
  },
  {
    name: "Misty",
    breed: "Siamese",
    age: "2 years",
    photo: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600",
    status: "Observation",
    statusColor: "text-amber-700 border-amber-100/30 bg-white/90",
    icon: "medication",
    note: "Post-Op Checkup"
  },
  {
    name: "Tank",
    breed: "Frenchie",
    age: "6 months",
    photo: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600",
    status: "Urgent",
    statusColor: "text-red-700 border-red-100/30 bg-white/90",
    icon: "warning",
    note: "Acute Respiratory"
  }
];

export default function StaffHomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDay, setActiveDay] = useState<string>("Mon");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [formattedDate, setFormattedDate] = useState<string>("");
  const [currentTime, setCurrentTime] = useState({ day: "Sun", minutes: 1032 });
  const [currentYear, setCurrentYear] = useState<number>(2026);

  // Authentication states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loginCardRef = useRef<HTMLDivElement>(null);

  const filteredPatients = PATIENTS.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToLogin = () => {
    loginCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    const emailInput = document.getElementById("staff-email-input");
    if (emailInput) (emailInput as HTMLInputElement).focus();
  };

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

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "dr.smith@vetflow.ai" && password === "password123") {
      setLoginMessage({ type: "success", text: "Access granted. Launching workspace dashboard..." });
      setTimeout(() => {
        window.location.href = "/staff/dashboard";
      }, 1000);
    } else {
      setLoginMessage({ type: "error", text: "Invalid email address or passcode. Please check credentials." });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = days[new Date().getDay()];
    setActiveDay(today);
    setCurrentYear(new Date().getFullYear());

    setFormattedDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const day = days[now.getDay()];
      const minutes = now.getHours() * 60 + now.getMinutes();
      setCurrentTime({ day, minutes });
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loginMessage) {
      const timer = setTimeout(() => {
        setLoginMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loginMessage]);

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
              onClick={() => scrollToSection("inventory")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Inventory
            </button>
            <button
              onClick={() => scrollToSection("schedule")}
              className="text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors cursor-pointer bg-transparent border-0 outline-none"
            >
              Schedule
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToLogin}
              className="hidden sm:block text-on-surface-variant font-semibold text-sm hover:text-primary px-4 py-2 transition-colors cursor-pointer bg-transparent border-none outline-none"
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
        <section id="hero" className="relative min-h-[90vh] flex items-center pt-44 pb-40 overflow-hidden px-8 lg:px-12 w-full z-10">
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          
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

          <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
            {/* Left: Imagery */}
            <div className="relative hidden lg:block max-w-[620px] w-full mr-auto">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-primary/5 to-secondary/5 border border-primary/10 -rotate-2 scale-98 pointer-events-none" />
              <div className="absolute -inset-2 rounded-[2.2rem] bg-white/40 border border-primary/5 rotate-1 pointer-events-none" />
              
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[1.4] transform hover:scale-[1.02] transition-transform duration-700">
                <img
                  alt="Veterinary Clinic Hero"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&auto=format&fit=crop&q=80"
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 z-20 bg-primary text-white px-5 py-4 rounded-[20px] shadow-2xl flex items-center gap-4 border border-white/10 select-none">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-xl">check_circle</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/70">VetFlow OS</span>
                  <span className="text-sm font-black">100% Operational</span>
                </div>
              </div>
            </div>

            {/* Right: Login Card */}
            <div className="space-y-6 text-left w-full flex flex-col items-end lg:-mt-8">
              <div className="w-full max-w-[520px] space-y-6">
                <div className="space-y-4">
                  <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
                    Less Paperwork.<br />
                    <span className="text-primary">More Healing.</span>
                  </h1>
                  <p className="text-lg text-slate-600 font-medium leading-relaxed">
                    Access clinical decision support and automated charting for today's caseload.
                  </p>
                </div>
                <div 
                  ref={loginCardRef}
                  className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 w-full animate-fade-in"
                >
                  <form onSubmit={handleLoginSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Staff Email</label>
                      <input
                        id="staff-email-input"
                        className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-slate-50 text-slate-700 font-bold text-xs"
                        placeholder="dr.smith@vetflow.ai"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center ml-1">
                        <label className="block text-[10px] font-black text-primary uppercase tracking-[0.2em]">Password</label>
                        <button 
                          type="button" 
                          onClick={() => setLoginMessage({ type: "success", text: "Password reset link sent to your registered clinic email." })} 
                          className="text-[10px] font-bold text-primary hover:underline cursor-pointer bg-transparent border-0 outline-none"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <input
                        id="staff-password-input"
                        className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-slate-50 text-slate-700 font-bold text-xs"
                        placeholder="••••••••"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    {loginMessage && (
                      <div className={`flex items-center gap-3 p-3.5 border rounded-xl text-xs font-bold ${
                        loginMessage.type === "success" 
                          ? "bg-teal-50 border-teal-200 text-teal-700" 
                          : "bg-red-50 border-red-200 text-red-700"
                      }`}>
                        <span className="material-symbols-outlined text-lg">
                          {loginMessage.type === "success" ? "check_circle" : "error"}
                        </span>
                        <span className="text-left flex-1">{loginMessage.text}</span>
                      </div>
                    )}

                    <button 
                      type="submit"
                      className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-98 transition-all duration-200 flex justify-center items-center gap-2 group cursor-pointer shadow-lg hover:shadow-primary/20"
                    >
                      Login
                      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Central Registry Section */}
        <section id="patients" className="px-12 relative overflow-hidden py-24 bg-gradient-to-b from-white to-[#f7f9fb]">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-4">
                <span className="text-primary font-extrabold text-xs uppercase tracking-[0.3em] mb-4 block">
                  Central Registry
                </span>
                <h2 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
                  Clinical Patient Records
                </h2>
              </div>
              <div className="relative w-full md:w-80">
                <input
                  className="w-full pl-12 pr-6 py-4 rounded-full border-2 border-slate-100 focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-white text-slate-700 font-bold text-xs shadow-sm"
                  placeholder="Search by pet name..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                  search
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient, index) => (
                  <div key={index} className="bg-white rounded-[2rem] overflow-hidden border border-slate-100/80 group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-slate-100/30">
                    <div className="h-56 relative overflow-hidden">
                      <img
                        alt={patient.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        src={patient.photo}
                      />
                      <div className={`absolute top-4 right-4 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-sm ${patient.statusColor}`}>
                        {patient.status}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-2xl font-black tracking-tight text-slate-800">{patient.name}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                          {patient.breed} • {patient.age}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <span className="material-symbols-outlined text-[18px]">{patient.icon}</span>
                        <span className="text-xs font-bold">{patient.note}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-1 md:col-span-3 flex flex-col items-center justify-center min-h-[360px] py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-200 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl">search_off</span>
                  </div>
                  <div className="space-y-2 max-w-sm">
                    <h4 className="font-extrabold text-lg text-slate-800">No Patient Found</h4>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed px-4">
                      No results matching <strong>"{searchQuery}"</strong>. Please verify the pet's name.
                    </p>
                  </div>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Inventory Management Section */}
        <section id="inventory" className="px-6 sm:px-12 relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-[#f0f9f8] to-[#f7f9fb] z-10 border-y border-slate-100/40">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left side stats */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <div className="space-y-4">
                <span className="text-primary font-extrabold text-xs uppercase tracking-[0.3em] block">
                  Logistics &amp; Pharmacy
                </span>
                <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
                  Real-time Inventory Asset Tracking
                </h2>
                <p className="text-base text-slate-600 font-medium leading-relaxed">
                  Automated stock replenishment tracking using smart API connections. Know immediately when critical anesthesia or vaccines require restock.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/30 hover:shadow-2xl hover:scale-[1.04] hover:-translate-y-1 transition-all duration-300 flex justify-between items-start group cursor-pointer active:scale-95">
                  <div>
                    <div className="text-primary font-black text-4xl mb-1.5 tracking-tight">92%</div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Stock Accuracy</div>
                  </div>
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-xl text-xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">check_circle</span>
                </div>
                <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/30 hover:shadow-2xl hover:scale-[1.04] hover:-translate-y-1 transition-all duration-300 flex justify-between items-start group cursor-pointer active:scale-95">
                  <div>
                    <div className="text-secondary font-black text-4xl mb-1.5 tracking-tight">04</div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Low Stock Alerts</div>
                  </div>
                  <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-xl text-xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">warning</span>
                </div>
              </div>
            </div>

            {/* Right side alert box list */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 sm:p-12 shadow-xl shadow-slate-100/40 space-y-6">
                <h3 className="text-2xl font-black tracking-tight text-slate-800 mb-6">Critical Alerts</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-red-100 bg-red-50 text-red-700">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-red-500">error</span>
                      <div className="text-left">
                        <p className="font-extrabold text-sm text-slate-800">Amoxicillin Drops</p>
                        <p className="text-[10px] text-slate-500 font-bold">Anesthesia Auxiliary</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 font-black text-[10px] uppercase">
                      Out of Stock
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-amber-100 bg-amber-50 text-amber-700">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-amber-500">warning</span>
                      <div className="text-left">
                        <p className="font-extrabold text-sm text-slate-800">Surgical Sutures</p>
                        <p className="text-[10px] text-slate-500 font-bold">Consumable Supplies</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-black text-[10px] uppercase">
                      Low Qty: 4
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-teal-500">local_shipping</span>
                      <div className="text-left">
                        <p className="font-extrabold text-sm text-slate-800">Rabies Vaccines</p>
                        <p className="text-[10px] text-slate-500 font-bold">General Prophylaxis</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 font-black text-[10px] uppercase">
                      In Transit
                    </span>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <button className="w-full py-4 bg-primary text-white font-black text-xs uppercase tracking-wider rounded-xl hover:bg-primary-container active:scale-95 transition-all shadow-md shadow-primary/10 cursor-pointer">
                    Manage Full Inventory
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Schedule Section */}
        <section id="schedule" className="px-12 bg-gradient-to-b from-white to-[#f7f9fb] relative overflow-hidden py-24">
          <div className="max-w-[1280px] mx-auto space-y-12">
            
            {/* Header info */}
            <div className="flex flex-col items-center justify-center text-center gap-6">
              <div className="space-y-4 flex flex-col items-center">
                <span className="text-primary font-extrabold text-xs uppercase tracking-[0.3em] block">
                  Staff Timelines
                </span>
                <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
                  Operational Roadmap
                </h2>
                <p className="text-base text-slate-600 font-medium max-w-xl mx-auto leading-relaxed text-center">
                  Track daily doctor assignments, clinical triage slots, and hospital flow in real-time.
                </p>
              </div>
            </div>

            {/* Timeline wrapper card */}
            <div className="bg-white rounded-[3rem] border border-slate-100/80 pt-5 sm:pt-6 pb-8 sm:pb-12 px-8 sm:px-12 shadow-[0_8px_30px_rgba(0,0,0,0.03)] text-left relative overflow-hidden">
              {/* Day selection tabs (Inside white card container) */}
              <div className="relative flex items-center p-1.5 bg-slate-100/80 rounded-2xl w-full mb-8 select-none">
                {/* Sliding indicator pill - Premium elastic overshoot transition curve */}
                <div 
                  className="absolute inset-y-1.5 rounded-xl shadow-md transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none" 
                  style={{
                    width: "calc((100% - 12px) / 7)",
                    left: `calc(6px + (${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(activeDay)} * (100% - 12px) / 7))`,
                    backgroundColor: activeDay === "Sun" ? "#ef4444" : "#005c55"
                  }} 
                />

                {(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const).map((day) => {
                  const isSelected = activeDay === day;
                  return (
                    <button
                      key={day}
                      onClick={() => setActiveDay(day)}
                      className={`relative z-10 flex-1 py-3 text-xs md:text-sm font-black rounded-xl transition-colors duration-300 cursor-pointer select-none text-center ${
                        isSelected
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots Container */}
              <div className="relative">
                <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-white to-transparent z-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none"></div>

                <div 
                  className="max-h-[430px] overflow-y-auto pr-4 space-y-2 scroll-smooth scrollbar-thin scrollbar-thumb-slate-100 scrollbar-track-transparent transition-all duration-300"
                >
                  {TIME_SLOTS_MINUTES.map((slot, index) => {
                    const isClosed = activeDay === "Sun";
                    const event = WEEKLY_EVENTS[activeDay]?.[slot.time];
                    const hasSchedule = !!event;
                    const isLunch = slot.time === "12:00 PM" || slot.time === "12:30 PM";
                    
                    const startM = slot.minutes;
                    const endM = index < TIME_SLOTS_MINUTES.length - 1 ? TIME_SLOTS_MINUTES[index + 1].minutes : 1050;
                    const isCurrentHour = currentTime.day === activeDay && currentTime.minutes >= startM && currentTime.minutes < endM;

                    const getLineOffset = (slotMin: number, idx: number) => {
                      if (activeDay !== currentTime.day) return null;
                      const currentMin = currentTime.minutes;
                      
                      if (currentMin < 480) {
                        return idx === 0 ? 0 : null;
                      }
                      
                      if (currentMin >= 1020) {
                        return idx === TIME_SLOTS_MINUTES.length - 1 ? 100 : null;
                      }
                      
                      const nextMin = idx < TIME_SLOTS_MINUTES.length - 1 ? TIME_SLOTS_MINUTES[idx + 1].minutes : 1050;
                      if (currentMin >= slotMin && currentMin < nextMin) {
                        const divisor = nextMin - slotMin;
                        return ((currentMin - slotMin) / divisor) * 100;
                      }
                      
                      return null;
                    };

                    const lineOffset = getLineOffset(slot.minutes, index);
                    const showLine = lineOffset !== null;

                    let containerClass = "border-teal-100 bg-teal-50/20";
                    let iconBgClass = "bg-teal-100 text-teal-600";
                    let iconName = "medical_services";
                    let pillClass = "bg-teal-50 text-teal-800 border-primary/20";
                    let textClass = "text-teal-900";
                    let subtextClass = "text-teal-600";
                    
                    if (event?.type === "secondary") {
                      containerClass = "border-amber-100 bg-amber-50/20";
                      iconBgClass = "bg-amber-100 text-amber-600";
                      iconName = "stethoscope";
                      pillClass = "bg-amber-50 text-amber-700 border-amber-200";
                      textClass = "text-amber-900";
                      subtextClass = "text-amber-600";
                    } else if (event?.type === "tertiary") {
                      containerClass = "border-emerald-100 bg-emerald-50/20";
                      iconBgClass = "bg-emerald-100 text-emerald-600";
                      iconName = "biotech";
                      pillClass = "bg-emerald-50 text-emerald-800 border-emerald-250";
                      textClass = "text-emerald-900";
                      subtextClass = "text-emerald-600";
                    } else if (event?.type === "info") {
                      containerClass = "border-blue-100 bg-blue-50/20";
                      iconBgClass = "bg-blue-100 text-blue-600";
                      iconName = "groups";
                      pillClass = "bg-blue-50 text-blue-700 border-blue-200";
                      textClass = "text-blue-900";
                      subtextClass = "text-blue-600";
                    }

                    return (
                      <div key={index} className="flex items-stretch gap-6 md:gap-8 group relative min-h-[70px]">
                        {/* Left Column: Time Axis */}
                        <div className="w-20 pt-4 text-right text-xs font-medium text-slate-400 select-none flex-shrink-0 flex justify-end">
                          {slot.time}
                        </div>
                        
                        {/* Middle Column: Timeline dots & connectors */}
                        <div className="flex flex-col items-center relative flex-shrink-0 w-5 select-none">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center z-10 transition-all duration-300 mt-[12px] group-hover:scale-125 ${
                            isClosed ? "bg-red-100"
                              : isLunch ? "bg-slate-200"
                              : hasSchedule
                              ? event.type === "primary" ? "bg-teal-100"
                                : event.type === "secondary" ? "bg-amber-100"
                                : event.type === "tertiary" ? "bg-emerald-100"
                                : "bg-blue-100"
                              : "bg-slate-100"
                          }`}>
                            <div className={`w-2 h-2 rounded-full ${
                              isClosed ? "bg-red-500"
                                : isLunch ? "bg-slate-500"
                                : hasSchedule
                                ? event.type === "primary" ? "bg-primary"
                                  : event.type === "secondary" ? "bg-secondary"
                                  : event.type === "tertiary" ? "bg-tertiary"
                                  : "bg-blue-500"
                                : "bg-slate-300"
                            }`} />
                          </div>
                          
                          {index < TIME_SLOTS_MINUTES.length - 1 && (
                            <div className="w-[2px] bg-slate-100 flex-1 my-0.5" />
                          )}
                        </div>

                        {/* Right Column: Event Info Cards */}
                        <div className="flex-1 pb-1 relative flex items-center">
                          {showLine && (
                            <div 
                              className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
                              style={{ top: `${lineOffset}%` }}
                            >
                              <span className="bg-red-500 text-white text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded-full uppercase scale-90 -translate-x-3 shadow-sm select-none">
                                {isClosed ? "Closed" : "NOW"}
                              </span>
                              <div className="flex-1 h-[2px] bg-red-500/70 border-t border-dashed border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                            </div>
                          )}
                          
                          {isClosed ? (
                            <div className={`p-2.5 px-4 rounded-xl border ${isCurrentHour ? "border-red-300 bg-red-50/80 ring-2 ring-red-500/10" : "border-red-100 bg-red-50/20"} flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-300 w-full`}>
                              <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                                  <span className="material-symbols-outlined text-lg">event_busy</span>
                                </div>
                                <div className="text-left">
                                  <span className="block font-extrabold text-sm text-slate-800">Weekly Rest Day</span>
                                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Clinic Closed</span>
                                </div>
                              </div>
                              <span className="px-3 py-1 bg-red-100 text-red-800 text-[10px] rounded-full uppercase font-black tracking-wider flex-shrink-0">
                                Closed
                              </span>
                            </div>
                          ) : isLunch ? (
                            <div className="p-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-300 w-full">
                              <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                                  <span className="material-symbols-outlined text-lg">restaurant</span>
                                </div>
                                <div className="text-left">
                                  <span className="block font-extrabold text-sm text-slate-800">Staff Lunch Hour</span>
                                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">No active clinical appointments</span>
                                </div>
                              </div>
                              <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] rounded-full uppercase font-black tracking-wider flex-shrink-0">
                                Lunch
                              </span>
                            </div>
                          ) : hasSchedule ? (
                            <div className={`p-2.5 px-4 rounded-xl border ${containerClass} flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-300 w-full`}>
                              <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-lg ${iconBgClass} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                  <span className="material-symbols-outlined text-lg">{iconName}</span>
                                </div>
                                <div className="text-left">
                                  <span className={`block font-extrabold text-sm ${textClass}`}>{event.title}</span>
                                  <span className={`block text-[10px] ${subtextClass} font-bold uppercase tracking-wider mt-0.5`}>{event.desc}</span>
                                </div>
                              </div>
                              <span className={`px-3 py-1 ${pillClass} text-[10px] rounded-full uppercase font-black tracking-wider flex-shrink-0 border`}>
                                {event.subtitle}
                              </span>
                            </div>
                          ) : (
                            <div className="p-2.5 px-4 rounded-xl border border-dashed border-slate-200 bg-white flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-300 w-full">
                              <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg border border-dashed border-slate-200 bg-slate-50 text-slate-400 flex items-center justify-center flex-shrink-0">
                                  <span className="material-symbols-outlined text-lg">add</span>
                                </div>
                                <div className="text-left">
                                  <span className="block font-extrabold text-sm text-slate-400">Available Slot</span>
                                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Open schedule spot</span>
                                </div>
                              </div>
                              <span className="px-3 py-1 bg-slate-100 text-slate-400 text-[10px] rounded-full uppercase font-black tracking-wider flex-shrink-0">
                                Open
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Revised Professional Footer */}
      <footer className="bg-on-surface text-white relative overflow-hidden pb-12 pt-12 text-left">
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
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#inventory">
                    Inventory
                  </a>
                </li>
                <li>
                  <a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#schedule">
                    Schedule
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
    </div>
  );
}

