"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  CheckCircle2,
  Calendar,
  Clock,
  Download,
  ArrowRight,
  ShieldCheck,
  Phone,
  Check,
  Timer,
  Stethoscope,
  MapPin,
} from "lucide-react";
import ClientSidebar from "@/components/ClientSidebar";
import InteractiveLottieCat from "@/components/InteractiveLottieCat";

export default function BookingConfirmationPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  const handleRecenterMap = () => {
    setMapKey((k) => k + 1);
  };

  // Confirmed Booking Mock Data
  const bookingDetails = {
    referenceId: "VF-2026-8942",
    pet: {
      name: "Bailey",
      breed: "Golden Retriever",
      age: "3 years old",
    },
    service: {
      name: "General Consultation",
      price: "₱850.00",
      duration: "45 min duration",
      category: "Clinical Care",
    },
    specialist: {
      name: "Dr. Sarah Jenkins",
      role: "Senior Veterinarian",
      specialty: "Internal Medicine & Surgery",
    },
    schedule: {
      date: "Monday, July 20, 2026",
      time: "10:00 AM — 10:45 AM",
    },
    clinic: {
      name: "RabSafe Animal Bite & VetFlow Care Clinic",
      address: "20 M. Villarica Rd, San Jose del Monte, 3023 Bulacan",
      phone: "+63 (02) 8924-5500",
      hours: "08:00 AM - 05:00 PM (Mon-Sat)",
    },
  };

  // Google Calendar Integration
  const handleGoogleCalendar = () => {
    const title = encodeURIComponent(`VetFlow Visit: ${bookingDetails.pet.name} (${bookingDetails.service.name})`);
    const details = encodeURIComponent(
      `Specialist: ${bookingDetails.specialist.name}\nClinic: ${bookingDetails.clinic.name}\nBooking Ref: #${bookingDetails.referenceId}\nAddress: ${bookingDetails.clinic.address}`
    );
    const location = encodeURIComponent(bookingDetails.clinic.address);
    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20260720T100000/20260720T104500&details=${details}&location=${location}`;
    window.open(googleUrl, "_blank");
  };

  // Real .ics File Export Generator
  const handleDownloadIcs = () => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//VetFlow//Booking Schedule//EN
BEGIN:VEVENT
SUMMARY:VetFlow Visit - ${bookingDetails.pet.name} (${bookingDetails.service.name})
DESCRIPTION:Specialist: ${bookingDetails.specialist.name}\\nBooking Ref: #${bookingDetails.referenceId}
LOCATION:${bookingDetails.clinic.address}
DTSTART:20260720T100000Z
DTEND:20260720T104500Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `VetFlow-Appointment-${bookingDetails.referenceId}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sidebarWidth = sidebarCollapsed ? "md:ml-[72px]" : "md:ml-64";

  return (
    <>
      {/* Material Symbols Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        rel="stylesheet"
      />

      <div className="bg-surface text-on-surface font-sans selection:bg-primary/20 min-h-screen overflow-x-hidden relative">
        {/* Shared Client Sidebar */}
        <ClientSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((v) => !v)}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />

        {/* Mobile Topbar */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 bg-white border-b border-outline-variant/15 shadow-sm">
          <button
            id="mobile-menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setMobileSidebarOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <img src="/vetflow-logo.png" alt="VetFlow" className="w-7 h-7 object-contain" />
            <span className="font-extrabold text-base text-primary tracking-tight">VetFlow</span>
          </div>
        </div>

        {/* ── Main Content Area ────────────────────────────────────────────────── */}
        <main
          id="main-content"
          className={`relative min-h-screen pb-24 px-6 md:px-14 lg:px-16 pt-24 md:pt-10 transition-all duration-300 ${sidebarWidth}`}
        >
          {/* Subtle Ambient Background Gradients */}
          <div className="fixed inset-0 pointer-events-none bg-gradient-to-br from-primary/[0.03] via-transparent to-secondary/[0.03] z-0" />

          {/* Container aligned with schedule */}
          <div className="relative z-10 max-w-7xl mx-auto space-y-8">
            
            {/* Top Navigation & Status Bar */}
            <div className="flex items-center justify-between pb-2">
              <Link
                id="back-to-booking-link"
                href="/booking"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:opacity-80 transition-all group"
              >
                <span className="material-symbols-outlined text-[20px] transition-transform group-hover:-translate-x-1">
                  arrow_back
                </span>
                Back to Bookings
              </Link>

              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-on-surface-variant px-4 py-1.5 rounded-full border border-outline-variant/30 text-xs tracking-widest uppercase font-bold shadow-sm">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Official Record
              </div>
            </div>

            {/* ── HERO CONFIRMATION CARD ──────────────────────────────────────── */}
            <section className="bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-xl shadow-primary/[0.03] relative overflow-hidden border border-outline-variant/15">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />

              <div className="flex items-start md:items-center gap-6 relative z-10">
                <div className="w-18 h-18 md:w-20 md:h-20 shrink-0 rounded-3xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/20">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-1.5">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                    Appointment Confirmed
                  </h1>
                  <p className="text-base md:text-lg text-on-surface-variant font-medium">
                    {bookingDetails.pet.name}&apos;s visit with{" "}
                    <span className="font-bold text-on-surface">{bookingDetails.specialist.name}</span> is all set.
                  </p>
                </div>
              </div>

              <div className="md:text-right border-t md:border-t-0 md:border-l border-outline-variant/20 pt-6 md:pt-0 md:pl-10 relative z-10 flex-shrink-0">
                <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-[0.15em] mb-1">
                  Booking Reference
                </p>
                <p className="text-2xl md:text-3xl font-black text-primary tracking-tight font-mono">
                  #{bookingDetails.referenceId}
                </p>
              </div>
            </section>

            {/* ── TWO-COLUMN GRID ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Details & Interactive Map Card */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Appointment Overview Card (Uniform Pet Icon & No Grey Hover Animation) */}
                <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-outline-variant/15 shadow-xl shadow-primary/[0.02] space-y-8">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight">
                      Appointment Overview
                    </h2>
                    <div className="h-px flex-1 bg-outline-variant/20 ml-2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Patient Card (Tilting Hover Animation & Larger Paw Icon) */}
                    <div className="group flex items-center gap-4 p-5 rounded-2xl border border-outline-variant/15 bg-white cursor-default">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:rotate-[12deg] group-hover:scale-110">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          pets
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-widest mb-0.5">
                          Patient
                        </p>
                        <p className="font-bold text-base text-on-surface">{bookingDetails.pet.name}</p>
                        <p className="text-xs font-semibold text-on-surface-variant/70">{bookingDetails.pet.breed}</p>
                      </div>
                    </div>

                    {/* Specialist Card (Tilting Hover Animation) */}
                    <div className="group flex items-center gap-4 p-5 rounded-2xl border border-outline-variant/15 bg-white cursor-default">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:-rotate-[12deg] group-hover:scale-110">
                        <Stethoscope className="w-9 h-9 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-widest mb-0.5">
                          Specialist
                        </p>
                        <p className="font-bold text-base text-on-surface">{bookingDetails.specialist.name}</p>
                        <p className="text-xs font-semibold text-on-surface-variant/70">{bookingDetails.specialist.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Scheduled Date & Details */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-[1.5rem] bg-primary/[0.04] border border-primary/10 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm flex-shrink-0">
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-base text-on-surface">{bookingDetails.schedule.date}</p>
                          <p className="text-xs font-extrabold text-primary">{bookingDetails.schedule.time}</p>
                        </div>
                      </div>
                      <span className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-primary/20 w-fit">
                        Confirmed Slot
                      </span>
                    </div>

                    {/* Service & Price */}
                    <div className="p-6 md:p-8 rounded-[1.5rem] border border-outline-variant/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div>
                        <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-widest mb-1">
                          Service Detail
                        </p>
                        <h3 className="text-xl font-bold text-on-surface">{bookingDetails.service.name}</h3>
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant mt-2 bg-surface-container-low px-3 py-1 rounded-lg">
                          <Timer className="w-4 h-4 text-primary" />
                          {bookingDetails.service.duration}
                        </div>
                      </div>
                      <div className="md:text-right">
                        <p className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                          {bookingDetails.service.price}
                        </p>
                        <span className="text-[10px] font-bold text-on-surface-variant/70 uppercase tracking-widest bg-outline-variant/10 px-2.5 py-0.5 rounded inline-block mt-1">
                          Pay at Clinic
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 📍 Interactive Google Map & Clinic Card (Map on RIGHT Side, Icon Pin Overlay, Recenter on Bottom-Right) */}
                <div className="bg-white rounded-[2.5rem] border border-outline-variant/15 shadow-xl shadow-primary/[0.02] overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-12 min-h-[360px]">
                    
                    {/* Left Side: Clinic Text Details (Tight Structured Card Layout) */}
                    <div className="md:col-span-6 lg:col-span-5 p-7 md:p-9 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest">
                          <MapPin className="w-3.5 h-3.5" />
                          Clinical Center
                        </div>
                        <h3 className="font-extrabold text-xl md:text-2xl text-on-surface tracking-tight leading-snug">
                          {bookingDetails.clinic.name}
                        </h3>
                        <p className="text-xs text-on-surface-variant/80 font-medium leading-relaxed pt-0.5">
                          {bookingDetails.clinic.address}
                        </p>
                      </div>

                      <div className="bg-surface-container-low/70 rounded-2xl p-4.5 border border-outline-variant/15 space-y-3.5">
                        <div className="flex items-center gap-3.5 text-xs font-semibold text-on-surface-variant">
                          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-primary flex-shrink-0 shadow-sm border border-outline-variant/10">
                            <Phone className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-wider text-on-surface-variant/50 block">Contact Hotline</span>
                            <span className="text-on-surface font-bold text-xs md:text-sm">{bookingDetails.clinic.phone}</span>
                          </div>
                        </div>

                        <div className="h-px bg-outline-variant/15 w-full" />

                        <div className="flex items-center gap-3.5 text-xs font-semibold text-on-surface-variant">
                          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-primary flex-shrink-0 shadow-sm border border-outline-variant/10">
                            <Clock className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-wider text-on-surface-variant/50 block">Operating Hours</span>
                            <span className="text-on-surface font-bold text-xs md:text-sm">{bookingDetails.clinic.hours}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side: Fully Interactive Google Map & Recenter Location Button */}
                    <div className="md:col-span-6 lg:col-span-7 relative min-h-[300px] md:min-h-[360px] w-full bg-surface-container-low overflow-hidden">
                      <iframe
                        key={mapKey}
                        title="RabSafe Animal Bite Center Map"
                        src="https://maps.google.com/maps?q=14.8143285,121.0436854&hl=en&z=16&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-full absolute inset-0"
                      />

                      {/* Recenter Location Button in BOTTOM RIGHT CORNER */}
                      <button
                        type="button"
                        id="recenter-map-btn"
                        onClick={handleRecenterMap}
                        aria-label="Recenter Map to pinned clinic location"
                        title="Recenter Map to Clinic Location"
                        className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-primary border border-outline-variant/30 px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer z-10"
                      >
                        <span className="material-symbols-outlined text-base">my_location</span>
                        Recenter Location
                      </button>
                    </div>

                  </div>
                </div>

              </div>

              {/* Right Column: Actions & Checklist */}
              <aside className="lg:col-span-4 space-y-8">
                
                {/* Sync & Export (Functional Google Calendar & .ics Download) */}
                <div className="bg-white rounded-[2rem] p-7 md:p-8 border border-outline-variant/15 shadow-xl shadow-primary/[0.02] space-y-5">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-on-surface-variant/70">
                    Sync &amp; Export
                  </h2>
                  <div className="flex flex-col gap-3">
                    <button
                      id="add-google-cal-btn"
                      onClick={handleGoogleCalendar}
                      className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-xs shadow-md shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      Add to Google Calendar
                    </button>
                    <button
                      id="download-ics-event-btn"
                      onClick={handleDownloadIcs}
                      className="w-full bg-surface-container-low text-on-surface py-4 rounded-2xl font-bold text-xs border border-outline-variant/20 hover:bg-surface-container-high active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4 text-primary" />
                      Download Event (.ics)
                    </button>
                  </div>
                </div>

                {/* Premium Pre-Visit Checklist */}
                <div className="bg-primary/[0.03] rounded-[2rem] p-7 md:p-8 border border-primary/10 shadow-sm relative overflow-hidden space-y-6">
                  <h2 className="text-xs font-extrabold text-primary uppercase tracking-[0.2em]">
                    Pre-Visit Checklist
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex gap-3.5 items-start">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 text-primary shadow-sm ring-1 ring-primary/20">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                        Secure your pet on a <strong className="text-on-surface">leash</strong> or in a{" "}
                        <strong className="text-on-surface">travel carrier</strong>.
                      </p>
                    </li>
                    <li className="flex gap-3.5 items-start">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 text-primary shadow-sm ring-1 ring-primary/20">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                        Bring <strong className="text-on-surface">vaccination records</strong> if this is your first visit.
                      </p>
                    </li>
                    <li className="flex gap-3.5 items-start">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 text-primary shadow-sm ring-1 ring-primary/20">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                        Arrive by <strong className="text-on-surface">9:50 AM</strong> for front-desk check-in.
                      </p>
                    </li>
                  </ul>
                </div>

                {/* Primary Navigation Button (Client Dashboard) */}
                <div className="flex flex-col gap-4">
                  <Link
                    id="client-dashboard-btn"
                    href="/dashboard"
                    className="w-full bg-primary text-white py-5 rounded-[1.5rem] flex items-center justify-center gap-3 hover:bg-primary-container transition-all font-extrabold text-base shadow-xl shadow-primary/20 group border-0"
                  >
                    <span>Client Dashboard</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </div>

              </aside>
            </div>

          </div>
        </main>

        {/* ── Footer ──────────────────────────────────────────────────────────── */}
        <footer className={`bg-on-surface text-white relative overflow-visible pb-12 pt-12 text-left transition-all duration-300 ${sidebarWidth}`}>
          <Script
            src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.9.14/dist/dotlottie-wc.js"
            type="module"
            strategy="lazyOnload"
          />

          {/* Interactive Lottie Cat Footer Accent */}
          <div className="absolute -top-24 sm:-top-40 right-2 sm:right-4 md:right-12 pointer-events-auto z-30 overflow-visible w-[180px] h-[180px] sm:w-[280px] sm:h-[280px]">
            <InteractiveLottieCat />
          </div>

          <div className="max-w-6xl mx-auto px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              {/* Brand */}
              <div className="lg:col-span-6 space-y-3 max-w-md">
                <div className="flex items-center gap-3">
                  <img src="/vetflow-logo.png" alt="VetFlow Logo" className="w-9 h-9 object-contain brightness-0 invert" />
                  <span className="text-2xl font-extrabold text-[#9cf2e8] tracking-tight">
                    VetFlow<span className="text-white opacity-40">OS</span>
                  </span>
                </div>
                <p className="text-xs text-white/60 font-medium leading-relaxed">
                  The digital foundation for modern veterinary practice. Harmonizing clinical excellence with operational precision.
                </p>
              </div>

              {/* Platform */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Platform</h4>
                <ul className="space-y-2 text-xs font-bold text-white/50">
                  <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">My Pets</a></li>
                  <li><Link href="/booking" className="hover:text-white transition-colors">Bookings</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">Medical Records</a></li>
                </ul>
              </div>

              {/* Support */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Support</h4>
                <ul className="space-y-2 text-xs font-bold text-white/50">
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Clinical Guides</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                </ul>
              </div>

              {/* Legal */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Legal</h4>
                <ul className="space-y-2 text-xs font-bold text-white/50">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              <span>© 2026 VetFlow Technologies Inc. All Rights Reserved.</span>
              <span>HIPAA Secured</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
