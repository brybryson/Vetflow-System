"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { CheckCircle2, ArrowRight, X, AlertCircle } from "lucide-react";
import ClientSidebar from "@/components/ClientSidebar";
import InteractiveLottieCat from "@/components/InteractiveLottieCat";

// ─── Types & Mock Data ─────────────────────────────────────────────────────────

interface Pet {
  id: string;
  name: string;
  breed: string;
  img: string;
}

interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  icon: string;
  category: "medical" | "grooming";
}

interface Specialist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  category: "vet" | "groomer";
}

const INITIAL_PETS: Pet[] = [
  {
    id: "bailey",
    name: "Bailey",
    breed: "Golden Retriever",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "luna",
    name: "Luna",
    breed: "Ragdoll Cat",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "cooper",
    name: "Cooper",
    breed: "Beagle",
    img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop&auto=format",
  },
];

const SERVICES: Service[] = [
  {
    id: "consultation",
    name: "General Consultation",
    price: "₱850",
    duration: "45 min",
    description: "Sick pet, lethargy, vomiting, or limping assessments.",
    icon: "medical_services",
    category: "medical",
  },
  {
    id: "preventative",
    name: "Preventative Care",
    price: "₱650",
    duration: "30 min",
    description: "Vaccinations, deworming, and heartworm prevention.",
    icon: "vaccines",
    category: "medical",
  },
  {
    id: "vaccines",
    name: "Vaccinations & Wellness",
    price: "₱550",
    duration: "30 min",
    description: "Annual check-ups, core vaccinations, and nutritional counseling.",
    icon: "vaccines",
    category: "medical",
  },
  {
    id: "dental",
    name: "Dental Care",
    price: "₱1,200",
    duration: "60 min",
    description: "Professional cleaning, extractions, and oral health assessments.",
    icon: "dentistry",
    category: "medical",
  },
  {
    id: "full-grooming",
    name: "Full Bath & Grooming Styling",
    price: "₱750",
    duration: "60 min",
    description: "Nail trim, ear cleaning, aromatic bath, blow dry, and breed styling.",
    icon: "content_cut",
    category: "grooming",
  },
  {
    id: "deshedding",
    name: "De-Shedding & Hygiene Care",
    price: "₱550",
    duration: "45 min",
    description: "Deep coat brushing, coat conditioning, and gland hygiene treatment.",
    icon: "shower",
    category: "grooming",
  },
];

const SPECIALISTS: Specialist[] = [
  {
    id: "sarah",
    name: "Dr. Sarah Jenkins",
    role: "Senior Veterinarian",
    specialty: "Internal Medicine & Surgery",
    category: "vet",
  },
  {
    id: "marcus",
    name: "Dr. Marcus Vance",
    role: "Veterinary Surgeon",
    specialty: "Orthopedics & Dental Care",
    category: "vet",
  },
  {
    id: "elena",
    name: "Elena Rostova",
    role: "Master Pet Groomer",
    specialty: "Full Styling & Hygiene Spa",
    category: "groomer",
  },
  {
    id: "javien",
    name: "Javien Cruz",
    role: "Pet Care Specialist",
    specialty: "Wellness & Bath Treatments",
    category: "groomer",
  },
];

const TIME_SLOTS = [
  "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "01:00 PM", "01:30 PM", "02:00 PM",
  "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function SchedulePage() {
  // ── System Date Constants ──────────────────────────────────────────────────
  const TODAY_YEAR = 2026;
  const TODAY_MONTH = 6; // July (0-indexed)
  const TODAY_DAY = 20;

  // ── Sidebar State ──────────────────────────────────────────────────────────
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // ── Booking Flow State ─────────────────────────────────────────────────────
  const [petsList, setPetsList] = useState<Pet[]>(INITIAL_PETS);
  const [selectedPet, setSelectedPet] = useState<Pet>(INITIAL_PETS[0]);
  const [selectedService, setSelectedService] = useState<Service>(SERVICES[0]);
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist>(SPECIALISTS[0]);
  const [notes, setNotes] = useState("");

  // Date Selection State
  const [calendarYear, setCalendarYear] = useState(2026);
  const [calendarMonth, setCalendarMonth] = useState(6); // 6 = July (0-indexed)
  const [selectedDay, setSelectedDay] = useState(20); // Defaults to Today (July 20)
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  // Modals State
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [newPetName, setNewPetName] = useState("");
  const [newPetBreed, setNewPetBreed] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [showPreConfirmModal, setShowPreConfirmModal] = useState(false);
  const [formError, setFormError] = useState("");

  // ── Calendar Calculations ──────────────────────────────────────────────────
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const firstDayOffset = (new Date(calendarYear, calendarMonth, 1).getDay() + 6) % 7; // Monday start
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const prevMonthDays = new Date(calendarYear, calendarMonth, 0).getDate();
  const leadingDays = Array.from({ length: firstDayOffset }, (_, i) => prevMonthDays - firstDayOffset + i + 1);

  const handlePrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth((m) => m + 1);
    }
  };

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    const validSpecialists = SPECIALISTS.filter((s) =>
      service.category === "grooming" ? s.category === "groomer" : s.category === "vet"
    );
    if (!validSpecialists.some((s) => s.id === selectedSpecialist.id)) {
      if (validSpecialists.length > 0) {
        setSelectedSpecialist(validSpecialists[0]);
      }
    }
  };

  const handleAddPet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetName.trim() || !newPetBreed.trim()) return;

    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      name: newPetName.trim(),
      breed: newPetBreed.trim(),
      img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=400&fit=crop&auto=format",
    };

    setPetsList((prev) => [...prev, newPet]);
    setSelectedPet(newPet);
    setNewPetName("");
    setNewPetBreed("");
    setShowAddPetModal(false);
  };

  const router = useRouter();

  const handleConfirmBooking = () => {
    setFormError("");
    setShowPreConfirmModal(true);
  };

  const handleFinalizeBooking = () => {
    setShowPreConfirmModal(false);
    router.push("/booking/confirmation");
  };

  const formattedDateString = `${MONTH_NAMES[calendarMonth]} ${selectedDay}, ${calendarYear}`;
  const dayOfWeekName = new Date(calendarYear, calendarMonth, selectedDay).toLocaleDateString("en-US", { weekday: "long" });

  const sidebarWidth = sidebarCollapsed ? "md:ml-[72px]" : "md:ml-64";

  return (
    <>
      {/* Material Symbols Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        rel="stylesheet"
      />

      <style jsx global>{`
        @keyframes floatBgParticle1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-24px) rotate(14deg); }
        }
        @keyframes floatBgParticle2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-32px) rotate(-18deg); }
        }
        @keyframes floatBgParticle3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float-bg-1 {
          animation: floatBgParticle1 6s infinite ease-in-out;
        }
        .animate-float-bg-2 {
          animation: floatBgParticle2 8s infinite ease-in-out 1s;
        }
        .animate-float-bg-3 {
          animation: floatBgParticle3 7s infinite ease-in-out 2s;
        }

        .pet-scroll-container {
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .pet-scroll-container::-webkit-scrollbar {
          height: 6px;
          background: transparent;
        }
        .pet-scroll-container::-webkit-scrollbar-thumb {
          background: transparent;
          border-radius: 9999px;
          transition: background-color 0.3s ease;
        }
        .pet-scroll-container:hover {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 92, 85, 0.35) transparent;
        }
        .pet-scroll-container:hover::-webkit-scrollbar-thumb {
          background: rgba(0, 92, 85, 0.35);
        }
      `}</style>

      <div className="bg-surface text-on-surface font-sans selection:bg-primary/20 min-h-screen overflow-x-hidden relative">
        {/* Shared Client Sidebar */}
        <ClientSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((v) => !v)}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />

        {/* Mobile topbar — fixed strip above main content */}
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
          <div className="fixed inset-0 pointer-events-none bg-gradient-to-br from-primary/[0.03] via-transparent to-secondary/[0.03] z-0" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Breadcrumb / Back button */}
            <div className="mb-2.5 flex items-center justify-between">
              <Link
                id="back-to-bookings-link"
                href="/booking"
                className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group"
              >
                <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1">
                  arrow_back
                </span>
                Back to Booking History
              </Link>
            </div>

            {/* Page Header */}
            <div className="mb-10">
              <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tight mb-2">
                Book Appointment
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant/80 font-medium">
                Schedule wellness care, medical visits, and grooming for your pet.
              </p>
            </div>

            {/* Grid Layout: Intake Wizard + Review Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* ── Left Column: Intake Wizard Steps ── */}
              <div className="lg:col-span-8 space-y-10">
                
                {/* STEP 1: Select Patient */}
                <section id="step-1" className="bg-white p-7 md:p-9 rounded-[2.5rem] border border-outline-variant/15 shadow-2xl shadow-primary/[0.03] space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-extrabold text-base shadow-sm ring-1 ring-primary/20">
                        1
                      </span>
                      <div>
                        <h2 className="text-2xl font-bold text-on-surface tracking-tight">Select Patient</h2>
                        <p className="text-xs font-medium text-on-surface-variant/60">Scroll left &amp; right to choose your pet</p>
                      </div>
                    </div>
                  </div>

                  {/* Pets Cards Horizontal Scroll Container (Scrollbar disappears when cursor is outside) */}
                  <div className="flex gap-4 pb-4 pt-1 px-1 pet-scroll-container scroll-smooth">
                    {petsList.map((pet) => {
                      const isSelected = selectedPet.id === pet.id;
                      return (
                        <button
                          key={pet.id}
                          id={`select-pet-${pet.id}`}
                          aria-label={`Select pet ${pet.name}`}
                          onClick={() => setSelectedPet(pet)}
                          className={`group cursor-pointer p-4 rounded-[2.2rem] text-left transition-all duration-300 relative overflow-hidden border w-[180px] sm:w-[200px] flex-shrink-0 ${
                            isSelected
                              ? "border-primary bg-primary/[0.03] ring-2 ring-primary/40 shadow-xl scale-[1.02]"
                              : "border-outline-variant/20 bg-surface-container-low/30 hover:bg-white hover:border-primary/40 hover:shadow-lg"
                          }`}
                        >
                          <div className="relative overflow-hidden rounded-[1.8rem] mb-3.5 aspect-square shadow-sm">
                            <img
                              src={pet.img}
                              alt={pet.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {isSelected && (
                              <div className="absolute top-3 right-3 bg-primary text-white p-1.5 rounded-full shadow-md">
                                <CheckCircle2 className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div className="px-1">
                            <p className="font-bold text-lg text-on-surface leading-snug truncate">{pet.name}</p>
                            <p className="text-xs font-semibold text-on-surface-variant/70 mt-0.5 truncate">{pet.breed}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* STEP 2: Reason for Visit */}
                <section id="step-2" className="bg-white p-7 md:p-9 rounded-[2.5rem] border border-outline-variant/15 shadow-2xl shadow-primary/[0.03] space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-extrabold text-base shadow-sm ring-1 ring-primary/20">
                        2
                      </span>
                      <h2 className="text-2xl font-bold text-on-surface tracking-tight">Reason for Visit</h2>
                    </div>
                  </div>

                  {/* Service Options Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SERVICES.map((service) => {
                      const isSelected = selectedService.id === service.id;
                      return (
                        <div
                          key={service.id}
                          id={`select-service-${service.id}`}
                          onClick={() => handleSelectService(service)}
                          className={`group cursor-pointer p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                            isSelected
                              ? "border-primary bg-primary/[0.04] ring-2 ring-primary/30 shadow-md scale-[1.01]"
                              : "border-outline-variant/20 bg-surface-container-low/30 hover:bg-white hover:border-primary/40 hover:shadow-sm"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                                  isSelected ? "bg-primary text-white shadow-sm" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                                }`}
                              >
                                <span className="material-symbols-outlined text-xl">{service.icon}</span>
                              </div>
                              <span className="text-xl font-black text-primary tracking-tight">{service.price}</span>
                            </div>
                            <h3 className="font-bold text-base mb-1 text-on-surface">{service.name}</h3>
                            <p className="text-xs text-on-surface-variant/75 leading-relaxed">{service.description}</p>
                          </div>
                          <div className="mt-4 pt-2 border-t border-outline-variant/10 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-on-surface-variant/70 uppercase tracking-wider">
                              <span className="material-symbols-outlined text-xs">schedule</span>
                              {service.duration}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Additional Notes Textarea */}
                  <div className="bg-surface-container-low/40 p-6 md:p-7 rounded-[2rem] border border-outline-variant/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="visit-notes-textarea" className="text-base font-bold text-on-surface">
                        Additional Notes
                      </label>
                      <span className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                        Optional
                      </span>
                    </div>
                    <textarea
                      id="visit-notes-textarea"
                      aria-label="Additional notes for visit"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Describe symptoms, pet behavior, grooming haircut instructions, or specific concerns in detail..."
                      className="w-full bg-white border border-outline-variant/25 rounded-2xl p-4 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all duration-200 shadow-sm placeholder:text-on-surface-variant/40 min-h-[110px] resize-y"
                      required
                    />
                    {formError && (
                      <p className="text-xs text-error font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {formError}
                      </p>
                    )}
                  </div>
                </section>

                {/* STEP 3: Select Specialist */}
                <section id="step-3-specialist" className="bg-white p-7 md:p-9 rounded-[2.5rem] border border-outline-variant/15 shadow-2xl shadow-primary/[0.03] space-y-8">
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-extrabold text-base shadow-sm ring-1 ring-primary/20">
                      3
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold text-on-surface tracking-tight">Select Specialist</h2>
                      <p className="text-xs font-medium text-on-surface-variant/60">
                        {selectedService.category === "grooming"
                          ? "Grooming service selected — Veterinarians are disabled"
                          : "Medical service selected — Groomers are disabled"}
                      </p>
                    </div>
                  </div>

                  {/* Specialists Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SPECIALISTS.map((spec) => {
                      const isSelected = selectedSpecialist.id === spec.id;
                      const isAligned = selectedService.category === "grooming"
                        ? spec.category === "groomer"
                        : spec.category === "vet";

                      return (
                        <button
                          key={spec.id}
                          id={`select-specialist-${spec.id}`}
                          disabled={!isAligned}
                          onClick={() => isAligned && setSelectedSpecialist(spec)}
                          className={`group w-full p-4.5 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between ${
                            !isAligned
                              ? "opacity-35 bg-surface-container-low/30 border-outline-variant/15 cursor-not-allowed"
                              : isSelected
                              ? "border-primary bg-primary/[0.04] ring-2 ring-primary/30 shadow-md scale-[1.01]"
                              : "border-outline-variant/20 bg-surface-container-low/30 hover:bg-white hover:border-primary/40 hover:shadow-sm"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[10px] font-black uppercase tracking-wider text-primary/70">{spec.role}</span>
                              {!isAligned && (
                                <span className="text-[9px] font-bold text-on-surface-variant/50 bg-outline-variant/20 px-2 py-0.5 rounded-full">
                                  N/A
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-sm text-on-surface truncate">{spec.name}</h3>
                            <p className="text-xs font-medium text-on-surface-variant/70 truncate mt-0.5">{spec.specialty}</p>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 ml-3" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* STEP 4: Select Date & Time */}
                <section id="step-4" className="bg-white p-7 md:p-9 rounded-[2.5rem] border border-outline-variant/15 shadow-2xl shadow-primary/[0.03] space-y-8">
                  <div className="flex items-center gap-3.5 mb-2">
                    <span className="w-9 h-9 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-extrabold text-base shadow-sm ring-1 ring-primary/20">
                      4
                    </span>
                    <h2 className="text-2xl font-bold text-on-surface tracking-tight">Select Date & Time</h2>
                  </div>

                  {/* Part A: Select New Date */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-on-surface font-heading">Select New Date</h3>
                        <p className="text-xs font-medium text-on-surface-variant/60">Choose an available appointment date</p>
                      </div>

                      {/* Month Navigator */}
                      <div className="flex items-center gap-2 bg-surface-container-low/80 px-3.5 py-1.5 rounded-xl border border-outline-variant/20 self-start sm:self-auto">
                        <button
                          id="calendar-prev-month-btn"
                          onClick={handlePrevMonth}
                          disabled={calendarYear <= TODAY_YEAR && calendarMonth <= TODAY_MONTH}
                          className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          aria-label="Previous Month"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_left</span>
                        </button>
                        <span className="text-xs font-bold text-on-surface min-w-[110px] text-center">
                          {MONTH_NAMES[calendarMonth]} {calendarYear}
                        </span>
                        <button
                          id="calendar-next-month-btn"
                          onClick={handleNextMonth}
                          className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant transition-colors"
                          aria-label="Next Month"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                      </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="bg-surface-container-low/50 p-5 rounded-2xl border border-outline-variant/20">
                      <div className="grid grid-cols-7 gap-1.5 text-center mb-3">
                        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
                          <span key={i} className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1.5 text-center">
                        {leadingDays.map((d, i) => (
                          <span key={`empty-${i}`} className="p-2.5 text-xs opacity-20 font-medium">{d}</span>
                        ))}
                        {daysArray.map((d) => {
                          const isSelected = d === selectedDay;
                          const isPast =
                            calendarYear < TODAY_YEAR ||
                            (calendarYear === TODAY_YEAR && calendarMonth < TODAY_MONTH) ||
                            (calendarYear === TODAY_YEAR && calendarMonth === TODAY_MONTH && d < TODAY_DAY);
                          const isToday =
                            calendarYear === TODAY_YEAR && calendarMonth === TODAY_MONTH && d === TODAY_DAY;

                          return (
                            <button
                              key={d}
                              id={`calendar-day-${d}`}
                              disabled={isPast}
                              onClick={() => setSelectedDay(d)}
                              className={`p-2.5 text-xs font-semibold rounded-xl transition-all duration-200 ${
                                isPast
                                  ? "text-on-surface-variant/30 bg-surface-container-low/40 cursor-not-allowed opacity-40 rounded-xl"
                                  : isSelected
                                  ? "bg-primary text-white shadow-md shadow-primary/20 scale-105 font-bold rounded-xl"
                                  : isToday
                                  ? "border-2 border-dashed border-primary bg-primary/[0.08] text-primary font-extrabold rounded-xl"
                                  : "hover:bg-primary/10 text-on-surface hover:text-primary rounded-xl"
                              }`}
                            >
                              {d}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Part B: Select Available Time Slot */}
                  <div className="space-y-4 pt-4 border-t border-outline-variant/15">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-on-surface font-heading">Select Available Time Slot</h3>
                        <p className="text-xs font-medium text-on-surface-variant/60">
                          Available times for {dayOfWeekName}, {MONTH_NAMES[calendarMonth]} {selectedDay}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold self-start sm:self-auto">
                        {selectedTime}
                      </span>
                    </div>

                    {/* Time Slots Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {TIME_SLOTS.map((t) => {
                        const isSelected = t === selectedTime;
                        return (
                          <button
                            key={t}
                            id={`time-slot-${t.replace(/[: ]/g, "-")}`}
                            onClick={() => setSelectedTime(t)}
                            className={`py-3 px-3 rounded-xl text-xs font-semibold transition-all duration-200 text-center border ${
                              isSelected
                                ? "bg-primary text-white border-primary shadow-md shadow-primary/20 scale-105 font-bold"
                                : "bg-surface-container-low/60 border-outline-variant/25 text-on-surface hover:border-primary/50 hover:bg-primary/5 shadow-sm"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

              </div>

              {/* ── Right Column: Enhanced Review & Summary Card ── */}
              <div className="lg:col-span-4 sticky top-12">
                <div className="bg-white rounded-[2.5rem] p-7 md:p-8 shadow-2xl shadow-primary/[0.06] border border-outline-variant/20 overflow-hidden relative">
                  {/* Subtle BG Accents */}
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/5 rounded-full pointer-events-none" />
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-secondary/5 rounded-full pointer-events-none" />

                  {/* Header */}
                  <div className="flex justify-between items-center mb-6 relative z-10">
                    <div>
                      <h3 className="text-2xl font-black tracking-tight text-on-surface">Review</h3>
                      <p className="text-xs font-semibold text-on-surface-variant/60">Appointment summary</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-primary px-3.5 py-1 bg-primary/10 rounded-full uppercase tracking-wider">
                      Draft
                    </span>
                  </div>

                  <div className="space-y-4 relative z-10">
                    {/* Patient Card */}
                    <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-surface-container-low/60 border border-outline-variant/15 shadow-sm">
                      <img
                        src={selectedPet.img}
                        alt={selectedPet.name}
                        className="w-11 h-11 rounded-xl object-cover shadow-sm ring-2 ring-white flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] font-black text-primary/70 uppercase tracking-widest block">Patient</span>
                        <p className="font-bold text-sm text-on-surface truncate">{selectedPet.name}</p>
                        <p className="text-xs font-semibold text-on-surface-variant/70 truncate">{selectedPet.breed}</p>
                      </div>
                    </div>

                    {/* Service Details — Decreased Gap */}
                    <div className="p-3.5 rounded-2xl bg-surface-container-low/40 border border-outline-variant/15 space-y-1.5">
                      <span className="text-[9px] font-black text-primary/70 uppercase tracking-widest block">Service</span>
                      <div className="flex justify-between items-baseline">
                        <p className="font-bold text-sm text-on-surface leading-snug truncate">{selectedService.name}</p>
                        <span className="text-lg font-black text-primary ml-2 flex-shrink-0">{selectedService.price}</span>
                      </div>
                      <div className="pt-1 border-t border-outline-variant/10 flex items-center justify-between text-xs text-on-surface-variant/70 font-semibold">
                        <span className="flex items-center gap-1 text-xs">
                          <span className="material-symbols-outlined text-sm text-primary">schedule</span>
                          {selectedService.duration}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-on-surface-variant/50">Fee</span>
                      </div>
                    </div>

                    {/* Specialist Details */}
                    <div className="p-3 rounded-2xl bg-surface-container-low/60 border border-outline-variant/15 shadow-sm">
                      <span className="text-[9px] font-black text-primary/70 uppercase tracking-widest block mb-0.5">Assigned Specialist</span>
                      <p className="font-bold text-xs text-on-surface truncate">{selectedSpecialist.name}</p>
                      <p className="text-[10px] font-semibold text-on-surface-variant/70 truncate mt-0.5">{selectedSpecialist.role}</p>
                    </div>

                    {/* Schedule Box — One Liner */}
                    <div className="p-3.5 bg-primary/[0.04] rounded-2xl border border-primary/10 flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="material-symbols-outlined text-base text-primary flex-shrink-0">calendar_today</span>
                        <span className="text-xs font-bold text-on-surface truncate">Schedule</span>
                      </div>
                      <span className="text-xs font-bold text-primary whitespace-nowrap">
                        {formattedDateString} at {selectedTime}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="pt-3">
                      <button
                        id="confirm-booking-btn"
                        aria-label="Confirm appointment booking"
                        onClick={handleConfirmBooking}
                        className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-base shadow-xl shadow-primary/20 hover:bg-primary-container hover:shadow-2xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 group"
                      >
                        <span>Confirm Appointment</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Reserved Specialist Alert */}
                <div className="mt-5 bg-[#cfeacd]/70 text-[#0a200e] p-4 rounded-2xl flex items-center gap-3.5 border border-[#cfeacd] shadow-sm">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                      verified
                    </span>
                  </div>
                  <p className="text-xs font-bold leading-snug">
                    {selectedSpecialist.name} is reserved for your visit.
                  </p>
                </div>
              </div>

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

          {/* Top Right Edge Corner Lottie Animation — Interactive Click Z Z Z */}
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

        {/* ── Add New Pet Modal ────────────────────────────────────────────────── */}
        {showAddPetModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddPetModal(false)} />
            <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl z-10 border border-outline-variant/20">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-on-surface">Add New Pet</h3>
                <button
                  aria-label="Close modal"
                  onClick={() => setShowAddPetModal(false)}
                  className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddPet} className="space-y-5">
                <div>
                  <label htmlFor="new-pet-name-input" className="block text-xs font-bold text-on-surface mb-2">
                    Pet Name
                  </label>
                  <input
                    id="new-pet-name-input"
                    aria-label="Pet Name"
                    type="text"
                    required
                    placeholder="e.g. Max, Bella, Milo"
                    value={newPetName}
                    onChange={(e) => setNewPetName(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div>
                  <label htmlFor="new-pet-breed-input" className="block text-xs font-bold text-on-surface mb-2">
                    Species / Breed
                  </label>
                  <input
                    id="new-pet-breed-input"
                    aria-label="Species or breed"
                    type="text"
                    required
                    placeholder="e.g. Labrador Retriever, Persian Cat"
                    value={newPetBreed}
                    onChange={(e) => setNewPetBreed(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddPetModal(false)}
                    className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 hover:bg-primary-container transition-all"
                  >
                    Save Pet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ── Success Confirmation Modal ─────────────────────────────────────── */}
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowSuccessModal(false)} />
            <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] p-8 md:p-10 shadow-2xl z-10 border border-outline-variant/20 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-3xl font-black text-on-surface tracking-tight mb-2">
                Appointment Confirmed!
              </h3>
              <p className="text-sm text-on-surface-variant/80 font-medium mb-6">
                We've reserved your slot for <span className="font-bold text-on-surface">{selectedPet.name}</span> with <span className="font-bold text-primary">{selectedSpecialist.name}</span>.
              </p>

              <div className="bg-surface/60 p-5 rounded-2xl border border-outline-variant/20 text-left space-y-2 mb-8 text-xs font-semibold">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant/60">Patient</span>
                  <span className="text-on-surface font-bold">{selectedPet.name} ({selectedPet.breed})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant/60">Service</span>
                  <span className="text-on-surface font-bold">{selectedService.name} ({selectedService.price})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant/60">Specialist</span>
                  <span className="text-on-surface font-bold">{selectedSpecialist.name} ({selectedSpecialist.role})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant/60">Scheduled Date</span>
                  <span className="text-primary font-bold">{formattedDateString} at {selectedTime}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  id="view-bookings-after-confirm"
                  href="/booking"
                  className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-xl font-bold text-xs shadow-md shadow-primary/20 hover:bg-primary-container transition-all"
                >
                  View Booking History
                </Link>
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    setNotes("");
                  }}
                  className="w-full sm:w-auto px-6 py-3 border border-outline-variant/30 text-on-surface text-xs font-bold rounded-xl hover:bg-surface-container transition-all"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── 24H Cancellation Policy Modal ─────────────────────────────────────── */}
        {showCancellationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowCancellationModal(false)}
            />
            <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] p-8 md:p-9 shadow-2xl z-10 border border-outline-variant/20 text-left space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-outline-variant/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-xl">schedule</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface tracking-tight">24H Cancellation Policy</h3>
                    <p className="text-xs font-semibold text-on-surface-variant/60">Appointment terms & rescheduling guidelines</p>
                  </div>
                </div>
                <button
                  aria-label="Close cancellation modal"
                  onClick={() => setShowCancellationModal(false)}
                  className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs font-medium text-on-surface-variant/90 leading-relaxed">
                <div className="p-4 rounded-2xl bg-primary/[0.04] border border-primary/10 flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl flex-shrink-0 mt-0.5">info</span>
                  <p className="text-xs text-on-surface font-semibold">
                    Appointments can be rescheduled or cancelled free of charge up to <strong>24 hours before</strong> your scheduled visit time.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <h4 className="font-bold text-sm text-on-surface">Key Terms & Guidelines:</h4>
                  <ul className="space-y-2.5 list-disc pl-5 text-on-surface-variant/80">
                    <li>
                      <strong className="text-on-surface">24+ Hours Notice:</strong> Full refund or hassle-free single-click rescheduling to any open slot on the calendar.
                    </li>
                    <li>
                      <strong className="text-on-surface">Late Cancellations (&lt; 24 Hours):</strong> May incur a nominal ₱200 administrative reservation fee to compensate scheduled specialists.
                    </li>
                    <li>
                      <strong className="text-on-surface">No-Show Policy:</strong> Unexcused no-shows may require advance deposit for future online bookings.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  id="close-cancellation-modal-btn"
                  onClick={() => setShowCancellationModal(false)}
                  className="px-6 py-3 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/20 hover:bg-primary-container transition-all cursor-pointer"
                >
                  I Understand
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Pre-Confirmation Review Modal (Compact Scaled-Down Design) ── */}
        {showPreConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-md transition-opacity"
              onClick={() => setShowPreConfirmModal(false)}
            />

            <div className="relative z-10 w-full max-w-[460px] mx-auto">
              {/* Background Decoration Layer */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary/20 to-teal-500/10 rounded-[2rem] blur-xl opacity-50 pointer-events-none" />

              <div className="relative bg-white rounded-[2rem] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.15)] overflow-hidden border border-white/60">
                {/* Dynamic Progress Header */}
                <div className="h-1.5 w-full bg-teal-50 relative overflow-hidden flex">
                  <div className="h-full w-1/4 border-r border-white/30 bg-primary/40" />
                  <div className="h-full w-1/4 border-r border-white/30 bg-primary/40" />
                  <div className="h-full w-1/4 border-r border-white/30 bg-primary/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-pulse blur-sm" />
                  </div>
                  <div className="h-full w-1/4 bg-primary/10" />
                </div>

                <div className="p-6 md:p-8">
                  {/* Enhanced Patient Section */}
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className="relative mb-3 group">
                      <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative w-18 h-18 rounded-full p-1 bg-white shadow-md ring-1 ring-gray-100">
                        <img
                          alt={selectedPet.name}
                          className="w-full h-full object-cover rounded-full"
                          src={selectedPet.img}
                        />
                      </div>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                      Confirming <span className="text-primary">{selectedPet.name}&apos;s</span>
                    </h1>
                    <p className="text-xs text-gray-500 mt-0.5">Review your clinical appointment summary</p>
                  </div>

                  {/* Rich Data Presentation (Grid/List with Icons) */}
                  <div className="bg-gray-50/70 rounded-2xl p-5 border border-gray-100 space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex items-center gap-3.5 group">
                        <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-gray-100 group-hover:scale-105 transition-transform">
                          <span className="material-symbols-outlined text-xl">medical_services</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                            Service Type
                          </p>
                          <p className="text-sm font-bold text-gray-800">{selectedService.name}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3.5 group">
                        <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-gray-100 group-hover:scale-105 transition-transform">
                          <span className="material-symbols-outlined text-xl">person_2</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                            Assigned Specialist
                          </p>
                          <p className="text-sm font-bold text-gray-800">{selectedSpecialist.name}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="flex items-center gap-3 group">
                          <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-gray-100 group-hover:scale-105 transition-transform">
                            <span className="material-symbols-outlined text-xl">calendar_today</span>
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                              Date
                            </p>
                            <p className="text-sm font-bold text-gray-800">
                              {MONTH_NAMES[calendarMonth].substring(0, 3)} {selectedDay}, {calendarYear}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 group">
                          <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-gray-100 group-hover:scale-105 transition-transform">
                            <span className="material-symbols-outlined text-xl">schedule</span>
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                              Time
                            </p>
                            <p className="text-sm font-bold text-gray-800">{selectedTime}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Fee Section (Polished) */}
                    <div className="pt-3.5 mt-3.5 border-t border-gray-200 flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          Total Cost
                        </p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-gray-900 tabular-nums tracking-tighter">
                            {selectedService.price}
                          </span>
                        </div>
                      </div>
                      <div className="bg-teal-50 text-primary px-3 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border border-teal-100/50">
                        Inclusive of VAT
                      </div>
                    </div>
                  </div>

                  {/* Polished CTA Section */}
                  <div className="mt-6 space-y-2.5">
                    <button
                      id="final-confirm-booking-modal-btn"
                      onClick={handleFinalizeBooking}
                      className="w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-[0_8px_20px_-6px_rgba(15,118,110,0.4)] hover:shadow-[0_12px_24px_-6px_rgba(15,118,110,0.5)] transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                      Confirm Appointment
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                    <button
                      onClick={() => setShowPreConfirmModal(false)}
                      className="w-full py-2.5 bg-transparent text-gray-400 hover:text-gray-900 font-semibold transition-colors text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Go Back &amp; Edit Details
                    </button>
                  </div>
                </div>

                {/* Bottom Card Shadow Embellishment */}
                <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[90%] h-3 bg-gray-200/40 blur-lg rounded-full -z-10" />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
