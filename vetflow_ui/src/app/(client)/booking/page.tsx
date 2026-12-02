"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Script from "next/script";
import { PawPrint, Heart, Bone, Cat, Dog, Stethoscope } from "lucide-react";
import ClientSidebar from "@/components/ClientSidebar";
import InteractiveLottieCat from "@/components/InteractiveLottieCat";

// ─── Data ────────────────────────────────────────────────────────────────────

const ALL_BOOKINGS = [
  { id: 1,  patient: "Bailey",  breed: "Dog · Golden Retriever",  service: "General Consultation", dateBooked: "July 01, 2026",  dateTime: "July 10, 2026 · 10:00 AM",  month: "July",   year: "2026", status: "Confirmed" },
  { id: 2,  patient: "Luna",    breed: "Cat · Ragdoll Cat",       service: "Preventative Care",    dateBooked: "June 05, 2026",  dateTime: "June 15, 2026 · 02:30 PM",  month: "June",   year: "2026", status: "Completed" },
  { id: 3,  patient: "Cooper",  breed: "Dog · Beagle",            service: "General Consultation", dateBooked: "May 10, 2026",   dateTime: "May 22, 2026 · 09:00 AM",   month: "May",    year: "2026", status: "Completed" },
  { id: 4,  patient: "Max",     breed: "Dog · Labrador",          service: "Vaccination",          dateBooked: "July 02, 2026",  dateTime: "July 12, 2026 · 11:30 AM",  month: "July",   year: "2026", status: "Cancelled" },
  { id: 5,  patient: "Bella",   breed: "Cat · Siamese",           service: "Dental Cleaning",      dateBooked: "June 28, 2026",  dateTime: "July 05, 2026 · 09:00 AM",  month: "July",   year: "2026", status: "Completed" },
  { id: 6,  patient: "Mochi",   breed: "Cat · British Shorthair", service: "Vaccination",          dateBooked: "May 01, 2026",   dateTime: "May 08, 2026 · 03:00 PM",   month: "May",    year: "2026", status: "Completed" },
  { id: 7,  patient: "Bailey",  breed: "Dog · Golden Retriever",  service: "Dental Cleaning",      dateBooked: "April 10, 2026", dateTime: "April 20, 2026 · 11:00 AM", month: "April",  year: "2026", status: "Completed" },
  { id: 8,  patient: "Cooper",  breed: "Dog · Beagle",            service: "Preventative Care",    dateBooked: "April 18, 2026", dateTime: "April 25, 2026 · 09:30 AM", month: "April",  year: "2026", status: "Completed" },
  { id: 9,  patient: "Luna",    breed: "Cat · Ragdoll Cat",       service: "General Consultation", dateBooked: "March 05, 2026", dateTime: "March 12, 2026 · 02:00 PM", month: "March",  year: "2026", status: "Completed" },
  { id: 10, patient: "Max",     breed: "Dog · Labrador",          service: "Dental Cleaning",      dateBooked: "March 20, 2026", dateTime: "March 28, 2026 · 10:30 AM", month: "March",  year: "2026", status: "Completed" },
  { id: 11, patient: "Bella",   breed: "Cat · Siamese",           service: "Vaccination",          dateBooked: "Feb 04, 2026",   dateTime: "Feb 14, 2026 · 01:00 PM",   month: "February", year: "2026", status: "Completed" },
  { id: 12, patient: "Mochi",   breed: "Cat · British Shorthair", service: "General Consultation", dateBooked: "Feb 10, 2026",   dateTime: "Feb 18, 2026 · 10:00 AM",   month: "February", year: "2026", status: "Completed" },
];

const PETS = [
  { name: "Bailey", breed: "Golden Retriever", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=80&h=80&fit=crop&auto=format" },
  { name: "Luna",   breed: "Ragdoll Cat",      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&h=80&fit=crop&auto=format" },
  { name: "Cooper", breed: "Beagle",           img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=80&h=80&fit=crop&auto=format" },
];

const SERVICES = [
  { name: "General Consultation", price: "₱450",   duration: "30 min", icon: "stethoscope" },
  { name: "Preventative Care",    price: "₱650",   duration: "45 min", icon: "health_and_safety" },
  { name: "Vaccination",          price: "₱350",   duration: "20 min", icon: "vaccines" },
  { name: "Dental Cleaning",      price: "₱1,200", duration: "60 min", icon: "mood" },
];

const TIMES = ["08:00 AM","09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","02:00 PM","02:30 PM","03:00 PM","04:00 PM"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const YEARS  = ["2024","2025","2026"];
const PAGE_SIZE = 5;

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Confirmed: "bg-primary text-white shadow-sm shadow-primary/20",
    Completed: "bg-surface-container text-on-surface-variant",
    Cancelled: "bg-error text-white shadow-sm shadow-error/20",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

// ─── Appointment Detail Modal ─────────────────────────────────────────────────────────────────

const PET_IMAGES: Record<string, string> = {
  Bailey: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=700&fit=crop&auto=format",
  Luna:   "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=700&fit=crop&auto=format",
  Cooper: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=700&fit=crop&auto=format",
  Max:    "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600&h=700&fit=crop&auto=format",
  Bella:  "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&h=700&fit=crop&auto=format",
  Mochi:  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=700&fit=crop&auto=format",
};

const PET_AGES: Record<string, string> = {
  Bailey: "4 Years",
  Luna:   "2 Years",
  Cooper: "3 Years",
  Max:    "5 Years",
  Bella:  "1 Year",
  Mochi:  "6 Months",
};

function AppointmentDetailModal({
  booking,
  onClose,
  onCancelBooking,
}: {
  booking: typeof ALL_BOOKINGS[0];
  onClose: () => void;
  onCancelBooking?: (id: number) => void;
}) {
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  
  // Dynamic Month, Year & Day Selection
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(6); // 6 = July (0-indexed)
  const [selectedDay, setSelectedDay] = useState(15);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("03:00 PM");
  const [activePicker, setActivePicker] = useState<"none" | "date" | "time">("none");

  const petImg = PET_IMAGES[booking.patient] ?? PET_IMAGES["Bailey"];
  const petAge = PET_AGES[booking.patient] ?? "3 Years";

  const statusStyles: Record<string, { pill: string; icon: string }> = {
    Confirmed: { pill: "bg-primary text-white shadow-md shadow-primary/20", icon: "verified" },
    Completed: { pill: "bg-surface-container text-on-surface-variant font-bold", icon: "task_alt" },
    Cancelled: { pill: "bg-error/10 text-error border border-error/20 font-bold", icon: "cancel" },
  };
  const s = statusStyles[booking.status] ?? statusStyles["Completed"];

  const [date, time] = booking.dateTime.split(" · ");

  const times = [
    "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  // Dynamic Date calculations
  const monthName = new Date(currentYear, currentMonth, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7;

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const formattedSelectedDate = new Date(currentYear, currentMonth, Math.min(selectedDay, daysInMonth)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto font-sans"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-on-surface/15 backdrop-blur-sm" onClick={onClose} />

      {/* Card Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col md:flex-row min-h-[520px] max-h-[90vh]">

        {/* ── Left pane: pet portrait — maintained ── */}
        <div className="w-full md:w-[44%] relative bg-surface-container flex flex-col overflow-hidden group min-h-[260px] md:min-h-0 flex-shrink-0">
          <div className="absolute inset-0 z-0">
            <img
              src={petImg}
              alt={booking.patient}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent" />
          </div>
          <div className="relative z-10 p-8 mt-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-black uppercase tracking-widest text-white mb-3">
              <span
                className="material-symbols-outlined text-xs transition-transform duration-300 group-hover:rotate-12"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >pets</span>
              Patient Profile
            </div>
            <h4 className="text-5xl font-black text-white tracking-tighter">{booking.patient}</h4>
            <p className="text-white/90 text-xs font-semibold mt-2">
              {booking.breed} • {petAge}
            </p>
          </div>
        </div>

        {/* ── Right pane: details OR reschedule OR cancel confirm ── */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-white relative">
          {showCancelConfirm ? (
            /* VIEW 3: Soft & Minimalist Cancellation Confirmation — Matching View 1 Layout */
            <>
              <div className="px-8 md:px-10 pt-8 pb-6 flex-1 flex flex-col overflow-y-auto">

                {/* Header — Identical structure to View 1 */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight font-heading">Cancel Appointment</h3>
                    <p className="text-on-surface-variant/60 text-xs mt-0.5 font-medium">Ref ID: #VF-{booking.id.toString().padStart(4, "0")}</p>
                  </div>
                  <button
                    onClick={() => setShowCancelConfirm(false)}
                    className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    aria-label="Close"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>

                {/* Body — Soft, structured, minimalist summary with depth */}
                <div className="flex-1 flex flex-col justify-start space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-on-surface leading-snug">Are you sure you want to cancel this booking?</h4>
                    <p className="text-xs text-on-surface-variant/70 font-normal mt-0.5">
                      This will cancel the upcoming appointment for <span className="font-semibold text-on-surface">{booking.patient}</span>.
                    </p>
                  </div>

                  {/* Appointment Summary Card */}
                  <div className="bg-surface-container-low/50 p-4 rounded-xl border border-outline-variant/15 space-y-2.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-on-surface-variant/60 font-medium">Medical Service</span>
                      <span className="font-semibold text-on-surface">{booking.service}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-on-surface-variant/60 font-medium">Scheduled Time</span>
                      <span className="font-semibold text-on-surface">{booking.dateTime}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-on-surface-variant/60 font-medium">Practitioner</span>
                      <span className="font-semibold text-on-surface">Dr. Sarah Jenkins</span>
                    </div>
                  </div>

                  {/* Concise Soft Info Hint */}
                  <div className="p-3 bg-surface-container-low/40 rounded-xl border border-outline-variant/15 text-xs text-on-surface-variant/75 flex items-center gap-2.5 leading-relaxed font-normal">
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant/50 flex-shrink-0">info</span>
                    <span>Your time slot with Dr. Sarah Jenkins will be released. You can rebook anytime.</span>
                  </div>
                </div>
              </div>

              {/* Footer actions — Identical position and padding to View 1 */}
              <div className="px-8 md:px-10 py-5 bg-surface/40 border-t border-outline-variant/10 flex items-center justify-end gap-3 flex-shrink-0">
                <button
                  onClick={() => setShowCancelConfirm(false)}
                  className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-on-surface-variant text-sm font-medium hover:bg-surface-container transition-all active:scale-95"
                >
                  Keep Appointment
                </button>
                <button
                  onClick={() => {
                    onCancelBooking?.(booking.id);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-error/10 text-error text-sm font-semibold hover:bg-error/20 active:scale-95 transition-all"
                >
                  Cancel Appointment
                </button>
              </div>
            </>
          ) : !isRescheduling ? (
            /* VIEW 1: Soft & Minimalist Appointment Details */
            <>
              <div className="px-8 md:px-10 pt-8 pb-6 flex-1 flex flex-col overflow-y-auto">

                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight font-heading">Appointment Details</h3>
                    <p className="text-on-surface-variant/60 text-xs mt-0.5 font-medium">Ref ID: #VF-{booking.id.toString().padStart(4, "0")}</p>
                  </div>
                  <button
                    id="close-detail-modal-btn"
                    aria-label="Close appointment details"
                    onClick={onClose}
                    className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>

                {/* Metadata — soft stacked rows aligned to top */}
                <div className="flex-1 flex flex-col justify-start divide-y divide-outline-variant/15">

                  {/* Row 1 — Service + Time side by side */}
                  <div className="grid grid-cols-2 gap-4 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-on-surface-variant/70">
                        <span className="material-symbols-outlined text-[16px]">stethoscope</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-on-surface-variant/60 mb-0.5">Medical Service</p>
                        <p className="font-semibold text-on-surface text-sm leading-snug">{booking.service}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-on-surface-variant/70">
                        <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-on-surface-variant/60 mb-0.5">Scheduled Time</p>
                        <p className="font-semibold text-on-surface text-sm">{date}</p>
                        <p className="text-xs font-medium text-on-surface-variant/80">{time}</p>
                      </div>
                    </div>
                  </div>

                  {/* Row 2 — Status + Practitioner side by side */}
                  <div className="grid grid-cols-2 gap-4 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-on-surface-variant/70">
                        <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-on-surface-variant/60 mb-1">Clinical Status</p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.pill}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-on-surface-variant/70">
                        <span className="material-symbols-outlined text-[16px]">person</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-on-surface-variant/60 mb-0.5">Practitioner</p>
                        <p className="font-semibold text-on-surface text-sm">Dr. Sarah Jenkins</p>
                        <p className="text-xs font-medium text-on-surface-variant/80">Senior Veterinarian</p>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 — Remarks */}
                  <div className="py-3.5">
                    <p className="text-xs font-semibold text-on-surface-variant/60 mb-1.5">Remarks</p>
                    <div className="p-3.5 bg-surface-container-low/60 rounded-xl border border-outline-variant/15 text-xs text-on-surface-variant/80 leading-relaxed font-normal">
                      Patient is responsive and in good health. Pre-examination vital signs normal. Preventative care routine check recommended every 6 months.
                    </div>
                  </div>

                </div>
              </div>

              {/* Footer actions */}
              <div className="px-8 md:px-10 py-5 bg-surface/40 border-t border-outline-variant/10 flex items-center justify-end gap-3 flex-shrink-0">
                {booking.status === "Cancelled" || booking.status === "Completed" ? (
                  <button
                    id="close-booking-btn"
                    aria-label="Close modal"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary-container active:scale-95 transition-all"
                  >
                    Close
                  </button>
                ) : (
                  <>
                    <button
                      id="cancel-booking-btn"
                      aria-label="Cancel booking"
                      onClick={() => setShowCancelConfirm(true)}
                      className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-on-surface-variant text-sm font-bold hover:bg-surface-container transition-all active:scale-95 cursor-pointer"
                    >
                      Cancel Booking
                    </button>
                    <button
                      id="reschedule-booking-btn"
                      aria-label="Reschedule booking"
                      onClick={() => setIsRescheduling(true)}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold flex items-center gap-2 shadow-md shadow-primary/20 hover:bg-primary-container hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px]">edit_calendar</span>
                      Reschedule
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            /* VIEW 2: Soft & Minimalist Reschedule View */
            <div className="relative flex-1 flex flex-col min-h-0 overflow-hidden bg-white">
              
              {/* Header */}
              <div className="px-8 md:px-10 pt-8 pb-5 flex justify-between items-start flex-shrink-0 border-b border-outline-variant/10">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight font-heading">Reschedule Appointment</h3>
                  <p className="text-on-surface-variant/60 text-xs mt-0.5 font-medium">Ref ID: #VF-{booking.id.toString().padStart(4, "0")} · {booking.patient}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                  aria-label="Close"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Main Content Area — Soft & Minimalist Form Cards */}
              <div className="flex-1 overflow-y-auto px-8 md:px-10 py-6 space-y-3.5 flex flex-col justify-start">

                {/* Current Appointment Strip */}
                <div className="bg-surface-container-low/60 p-3.5 rounded-2xl border border-outline-variant/15 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center text-on-surface-variant/70 flex-shrink-0">
                      <span className="material-symbols-outlined text-[16px]">event_busy</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-on-surface-variant/60 block">Current Schedule</span>
                      <span className="text-sm font-semibold text-on-surface block mt-0.5">{booking.dateTime}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-outline-variant/25 text-on-surface-variant text-xs font-semibold">
                    {booking.service}
                  </span>
                </div>

                {/* Date Input Trigger Card */}
                <div
                  onClick={() => setActivePicker("date")}
                  className="p-3.5 bg-surface-container-low/50 hover:bg-surface-container-low rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-200 cursor-pointer group flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 group-hover:bg-primary group-hover:text-white text-on-surface-variant/70 flex items-center justify-center transition-all duration-200 flex-shrink-0">
                      <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-on-surface-variant/60 block">Select New Date</span>
                      <span className="text-sm font-semibold text-on-surface block mt-0.5">{formattedSelectedDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-outline-variant/25 group-hover:border-primary/30 text-xs font-semibold text-primary transition-all">
                    <span>Change</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </div>

                {/* Time Slot Input Trigger Card */}
                <div
                  onClick={() => setActivePicker("time")}
                  className="p-3.5 bg-surface-container-low/50 hover:bg-surface-container-low rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-200 cursor-pointer group flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/20 group-hover:bg-primary group-hover:text-white text-on-surface-variant/70 flex items-center justify-center transition-all duration-200 flex-shrink-0">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-on-surface-variant/60 block">Select Time Slot</span>
                      <span className="text-sm font-semibold text-on-surface block mt-0.5">{selectedTimeSlot}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-outline-variant/25 group-hover:border-primary/30 text-xs font-semibold text-primary transition-all">
                    <span>Select</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </div>

              </div>

              {/* Footer Actions — Soft Minimalist Buttons */}
              <div className="px-8 md:px-10 py-5 bg-surface/40 border-t border-outline-variant/10 flex items-center justify-end gap-3 flex-shrink-0">
                <button
                  onClick={() => setIsRescheduling(false)}
                  className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-on-surface-variant text-sm font-medium hover:bg-surface-container transition-all active:scale-95 whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-sm hover:bg-primary-container active:scale-95 transition-all whitespace-nowrap"
                >
                  Confirm Reschedule
                </button>
              </div>

              {/* ── SUB-MODAL 1: Date Picker Popover Overlay ── */}
              {activePicker === "date" && (
                <div className="absolute inset-0 z-30 bg-white flex flex-col animate-in fade-in duration-200">
                  <div className="px-8 md:px-10 pt-6 pb-4 flex justify-between items-center border-b border-outline-variant/10 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActivePicker("none")}
                        className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                      >
                        <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                      </button>
                      <h4 className="text-lg font-bold text-on-surface font-heading">Select New Date</h4>
                    </div>
                    <button
                      onClick={() => setActivePicker("none")}
                      className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                  </div>

                  {/* Top-aligned Content Container */}
                  <div className="flex-1 overflow-y-auto px-8 md:px-10 py-5 flex flex-col justify-start space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-on-surface-variant/60">Navigate Month</span>
                      <div className="flex gap-1.5 items-center bg-surface-container-low/80 px-3 py-1.5 rounded-xl border border-outline-variant/20">
                        <button
                          onClick={handlePrevMonth}
                          disabled={currentYear <= 2026 && currentMonth <= 6}
                          className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          aria-label="Previous Month"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_left</span>
                        </button>
                        <span className="text-xs font-semibold text-on-surface min-w-[100px] text-center">{monthName}</span>
                        <button
                          onClick={handleNextMonth}
                          className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant transition-colors"
                          aria-label="Next Month"
                        >
                          <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                      </div>
                    </div>

                    <div className="bg-surface-container-low/50 p-4 rounded-2xl border border-outline-variant/20">
                      <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
                          <span key={i} className="text-[10px] font-semibold text-on-surface-variant/60 uppercase">{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1.5 text-center">
                        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                          <span key={`empty-${i}`} className="p-2" />
                        ))}
                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
                          const isSelected = d === selectedDay;
                          const isPast = (currentYear < 2026) || (currentYear === 2026 && currentMonth < 6) || (currentYear === 2026 && currentMonth === 6 && d < 20);

                          return (
                            <button
                              key={d}
                              disabled={isPast}
                              onClick={() => {
                                setSelectedDay(d);
                              }}
                              className={`p-2.5 text-xs font-semibold rounded-xl transition-all duration-200 ${
                                isPast
                                  ? "text-on-surface-variant/40 bg-surface-container-low/50 cursor-not-allowed"
                                  : isSelected
                                  ? "bg-primary text-white shadow-sm scale-105"
                                  : "hover:bg-primary/10 text-on-surface hover:text-primary"
                              }`}
                            >
                              {d}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Sub-modal 1 Footer with Confirm Date Button */}
                  <div className="px-8 md:px-10 py-4 border-t border-outline-variant/10 flex items-center justify-between bg-surface/40 flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">{formattedSelectedDate}</span>
                    <button
                      onClick={() => setActivePicker("none")}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-sm hover:bg-primary-container active:scale-95 transition-all"
                    >
                      Confirm Date
                    </button>
                  </div>
                </div>
              )}

              {/* ── SUB-MODAL 2: Time Slot Picker Popover Overlay ── */}
              {activePicker === "time" && (
                <div className="absolute inset-0 z-30 bg-white flex flex-col animate-in fade-in duration-200">
                  <div className="px-8 md:px-10 pt-6 pb-4 flex justify-between items-center border-b border-outline-variant/10 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActivePicker("none")}
                        className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                      >
                        <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                      </button>
                      <h4 className="text-lg font-bold text-on-surface font-heading">Select Available Time Slot</h4>
                    </div>
                    <button
                      onClick={() => setActivePicker("none")}
                      className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                  </div>

                  {/* Top-aligned Content Container */}
                  <div className="flex-1 overflow-y-auto px-8 md:px-10 py-5 flex flex-col justify-start space-y-4">
                    <p className="text-xs font-medium text-on-surface-variant/60">Select your preferred time slot:</p>
                    <div className="grid grid-cols-4 gap-3">
                      {times.map((t) => {
                        const isDisabled = t === "09:30 AM";
                        const isSelected = t === selectedTimeSlot;

                        return (
                          <button
                            key={t}
                            disabled={isDisabled}
                            onClick={() => {
                              setSelectedTimeSlot(t);
                            }}
                            className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 text-center border ${
                              isSelected
                                ? "bg-primary text-white border-primary shadow-sm scale-105"
                                : isDisabled
                                ? "opacity-30 border-outline-variant/20 line-through cursor-not-allowed bg-surface-container"
                                : "bg-surface-container-low/60 border-outline-variant/25 text-on-surface hover:border-primary/50 hover:bg-primary/5"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sub-modal 2 Footer with Confirm Time Slot Button */}
                  <div className="px-8 md:px-10 py-4 border-t border-outline-variant/10 flex items-center justify-between bg-surface/40 flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">{selectedTimeSlot}</span>
                    <button
                      onClick={() => setActivePicker("none")}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-sm hover:bg-primary-container active:scale-95 transition-all"
                    >
                      Confirm Time Slot
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}: {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}) {
  const navItems = [
    { label: "Dashboard",       icon: "home",           href: "/dashboard", active: false },
    { label: "My Pets",         icon: "pets",           href: "#",          active: false },
    { label: "Bookings",        icon: "calendar_month", href: "/booking",   active: true  },
    { label: "Medical Records", icon: "description",    href: "#",          active: false },
  ];

  const sidebarContent = (isMobile: boolean) => (
    <>
      {/* Decorative top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-container to-tertiary" />

      {/* Header: logo + toggle */}
      {!isMobile && collapsed ? (
        /* Collapsed desktop: just the centred toggle button */
        <div className="flex justify-center items-center py-5 mb-6">
          <button
            id="sidebar-toggle-btn"
            aria-label="Toggle Navigation Sidebar"
            onClick={onToggle}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant group"
          >
            <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:scale-110">
              menu
            </span>
          </button>
        </div>
      ) : (
        /* Expanded desktop or any mobile: logo + action button */
        <div className="flex items-center justify-between px-4 py-5 mb-6">
          <div className="flex items-center gap-3">
            <img src="/vetflow-logo.png" alt="VetFlow Logo" className="w-9 h-9 object-contain flex-shrink-0" />
            <div>
              <span className="font-extrabold text-lg text-primary tracking-tight leading-none block">VetFlow</span>
              <span className="text-[9px] uppercase tracking-widest text-on-surface-variant opacity-50 mt-0.5 block">Clinical Suite</span>
            </div>
          </div>
          {isMobile ? (
            <button
              aria-label="Close navigation"
              onClick={onMobileClose}
              className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          ) : (
            <button
              id="sidebar-toggle-btn"
              aria-label="Toggle Navigation Sidebar"
              onClick={onToggle}
              className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant group"
            >
              <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:scale-110">
                menu_open
              </span>
            </button>
          )}
        </div>
      )}

      {/* Nav items */}
      <nav className={`flex-1 space-y-0.5 ${ !isMobile && collapsed ? "px-0 flex flex-col items-center" : "px-3" }`}>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            title={!isMobile && collapsed ? item.label : undefined}
            className={`group relative flex items-center rounded-xl transition-all duration-200 ${
              item.active
                ? "text-primary bg-primary/10 font-bold"
                : "text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface"
            } ${
              !isMobile && collapsed
                ? "w-11 h-11 justify-center"
                : "px-3 py-3"
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
              style={item.active ? { fontVariationSettings: '"FILL" 1' } : undefined}
            >
              {item.icon}
            </span>
            <span
              className={`text-sm whitespace-nowrap transition-all duration-200 ${
                !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
              } ${
                item.active ? "font-bold" : "font-semibold"
              }`}
            >
              {item.label}
            </span>
          </a>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className={`mt-auto space-y-0.5 pt-4 pb-6 border-t border-outline-variant/15 ${
        !isMobile && collapsed ? "flex flex-col items-center px-0" : "px-3"
      }`}>
        <a
          href="#"
          title={!isMobile && collapsed ? "Settings" : undefined}
          className={`group flex items-center rounded-xl text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-200 ${
            !isMobile && collapsed ? "w-11 h-11 justify-center" : "px-3 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110">settings</span>
          <span className={`text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
            !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
          }`}>Settings</span>
        </a>
        <a
          href="#"
          title={!isMobile && collapsed ? "Logout" : undefined}
          className={`group flex items-center rounded-xl text-error hover:bg-error/10 transition-all duration-200 ${
            !isMobile && collapsed ? "w-11 h-11 justify-center" : "px-3 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110">logout</span>
          <span className={`text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
            !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
          }`}>Logout</span>
        </a>
      </div>
    </>
  );

  return (
    <>
      {/* ── Desktop sidebar (md+) ── */}
      <aside
        id="sidebar"
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 bg-white border-r border-outline-variant/20 z-40 shadow-xl shadow-primary/5 transition-all duration-300 ease-in-out overflow-hidden ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* ── Mobile overlay backdrop ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile drawer — slides down from the topbar (phone only) ── */}
      <aside
        className={`fixed top-[52px] left-0 right-0 bg-white border-b border-outline-variant/20 z-50 shadow-2xl flex flex-col md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        {sidebarContent(true)}
      </aside>
    </>
  );
}

// ─── Booking Wizard ───────────────────────────────────────────────────────────

function BookingWizardModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedPet, setSelectedPet] = useState<typeof PETS[0] | null>(null);
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => onClose(), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-outline-variant/20 flex flex-col">
        {/* Header */}
        <div className="px-8 pt-8 pb-5 border-b border-outline-variant/10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-on-surface tracking-tight">Book New Appointment</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">
              {step === 1 && "Step 1 of 3 · Select your pet"}
              {step === 2 && "Step 2 of 3 · Choose a service"}
              {step === 3 && "Step 3 of 3 · Pick a time slot"}
            </p>
          </div>
          <button id="close-wizard-btn" aria-label="Close booking wizard" onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Progress */}
        <div className="px-8 pt-5 pb-1">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= step ? "bg-primary" : "bg-outline-variant/30"}`} />
            ))}
          </div>
        </div>

        {confirmed ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: '"FILL" 1' }}>check_circle</span>
            </div>
            <h3 className="text-2xl font-black text-on-surface">Appointment Confirmed!</h3>
            <p className="text-on-surface-variant text-sm">Your booking has been submitted successfully.</p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row flex-1">
            <section className="flex-1 px-8 py-7">
              {step === 1 && (
                <div>
                  <h3 className="text-base font-bold text-on-surface mb-5">Which pet are you booking for?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PETS.map((pet) => {
                      const isSelected = selectedPet?.name === pet.name;
                      return (
                        <button key={pet.name} id={`pet-card-${pet.name.toLowerCase()}`}
                          aria-label={`Select ${pet.name}`} onClick={() => setSelectedPet(pet)}
                          className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${isSelected ? "border-primary bg-primary/5 shadow-lg shadow-primary/10 ring-1 ring-primary" : "border-outline-variant/40 hover:border-primary/40 hover:bg-primary/[0.02]"}`}>
                          <img src={pet.img} alt={pet.name} className="w-14 h-14 rounded-xl object-cover mb-3" />
                          <p className="font-bold text-on-surface text-sm">{pet.name}</p>
                          <p className="text-xs text-on-surface-variant mt-0.5">{pet.breed}</p>
                          {isSelected && (
                            <span className="mt-2 inline-flex items-center gap-1 text-primary text-[10px] font-bold uppercase tracking-wider">
                              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>check_circle</span>
                              Selected
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h3 className="text-base font-bold text-on-surface mb-5">What service does {selectedPet?.name} need?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICES.map((svc) => {
                      const isSelected = selectedService?.name === svc.name;
                      return (
                        <button key={svc.name} id={`service-option-${svc.name.toLowerCase().replace(/\s+/g, "-")}`}
                          aria-label={`Select ${svc.name}`} onClick={() => setSelectedService(svc)}
                          className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${isSelected ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-outline-variant/40 hover:border-primary/40 hover:bg-primary/[0.02]"}`}>
                          <div className="flex items-start justify-between mb-2">
                            <span className={`material-symbols-outlined text-2xl ${isSelected ? "text-primary" : "text-on-surface-variant"}`} style={{ fontVariationSettings: '"FILL" 1' }}>{svc.icon}</span>
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{svc.price}</span>
                          </div>
                          <h4 className="font-bold text-on-surface text-sm">{svc.name}</h4>
                          <p className="text-xs text-on-surface-variant mt-0.5">{svc.duration}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {step === 3 && (
                <div>
                  <h3 className="text-base font-bold text-on-surface mb-2">Pick a preferred time slot</h3>
                  <p className="text-xs text-on-surface-variant mb-5 font-medium">Available slots for <span className="text-primary font-bold">this week</span></p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIMES.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button key={time} id={`time-slot-${time.replace(/[\s:]/g, "-")}`}
                          aria-label={`Select ${time}`} onClick={() => setSelectedTime(time)}
                          className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all duration-200 cursor-pointer ${isSelected ? "border-primary bg-primary text-white shadow-md shadow-primary/20" : "border-outline-variant/40 text-on-surface-variant hover:border-primary/40 hover:bg-primary/[0.02]"}`}>
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* Summary */}
            <aside className="md:w-72 bg-surface/60 border-t md:border-t-0 md:border-l border-outline-variant/10 px-7 py-7 flex flex-col gap-5">
              <h3 className="text-xs font-bold text-primary/60 uppercase tracking-widest">Summary</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  {selectedPet ? (
                    <img src={selectedPet.img} alt={selectedPet.name} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant text-lg">pets</span>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-on-surface-variant font-medium">Patient</p>
                    <p id="sum-pet" className="text-sm font-bold text-on-surface">{selectedPet?.name ?? "—"}</p>
                    <p id="sum-breed" className="text-[10px] text-on-surface-variant">{selectedPet?.breed ?? ""}</p>
                  </div>
                </div>
                <div className="h-px bg-outline-variant/20" />
                <div>
                  <p className="text-xs text-on-surface-variant font-medium mb-1">Service</p>
                  <p id="sum-service" className="text-sm font-bold text-on-surface">{selectedService?.name ?? "—"}</p>
                  <p id="sum-duration" className="text-[10px] text-on-surface-variant">{selectedService?.duration ?? ""}</p>
                </div>
                {selectedService && (
                  <div className="bg-primary/5 rounded-xl px-4 py-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-on-surface-variant">Estimated Fee</span>
                    <span id="sum-price" className="text-base font-black text-primary">{selectedService.price}</span>
                  </div>
                )}
                <div>
                  <p className="text-xs text-on-surface-variant font-medium mb-1">Preferred Time</p>
                  <p id="sum-time" className="text-sm font-bold text-on-surface">{selectedTime ? `at ${selectedTime}` : "—"}</p>
                </div>
              </div>
            </aside>
          </div>
        )}

        {!confirmed && (
          <div className="px-8 py-5 border-t border-outline-variant/10 flex justify-between items-center">
            {step > 1 ? (
              <button id="wizard-back-btn" aria-label="Go to previous step" onClick={() => setStep((s) => s - 1)}
                className="px-6 py-2.5 rounded-xl border border-outline-variant/40 text-sm font-bold text-on-surface-variant hover:bg-surface-container transition-colors">
                Back
              </button>
            ) : <div />}
            {step < 3 ? (
              <button id="wizard-next-btn" aria-label="Go to next step"
                disabled={step === 1 ? !selectedPet : !selectedService}
                onClick={() => setStep((s) => s + 1)}
                className="px-8 py-2.5 rounded-xl bg-primary text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary-container transition-all active:scale-95 shadow-md shadow-primary/20">
                Next
              </button>
            ) : (
              <button id="confirm-booking-btn" aria-label="Confirm appointment booking"
                disabled={!selectedTime} onClick={handleConfirm}
                className="px-8 py-2.5 rounded-xl bg-primary text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary-container transition-all active:scale-95 shadow-md shadow-primary/20">
                Confirm Booking
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BookingPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<typeof ALL_BOOKINGS[0] | null>(null);

  // Filters — Defaults to current month ("July") and current year ("2026")
  const [filterMonth, setFilterMonth] = useState("July");
  const [filterYear, setFilterYear] = useState("2026");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const sidebarWidth = sidebarCollapsed ? "md:ml-[72px]" : "md:ml-64";

  // Apply filters
  const filteredBookings = useMemo(() => {
    let list = ALL_BOOKINGS;
    if (filterMonth !== "All") list = list.filter((b) => b.month === filterMonth);
    if (filterYear !== "All")  list = list.filter((b) => b.year  === filterYear);
    return list;
  }, [filterMonth, filterYear]);

  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedBookings = filteredBookings.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleMonthChange = (m: string) => {
    setFilterMonth(m);
    setCurrentPage(1);
  };
  const handleYearChange = (y: string) => {
    setFilterYear(y);
    setCurrentPage(1);
  };

  // Page numbers to show
  const pageNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push("...");
      for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" rel="stylesheet" />

      <div className="bg-surface text-on-surface min-h-screen overflow-x-hidden">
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

        <main id="main-content" className={`relative min-h-screen pb-24 px-6 md:px-14 lg:px-16 pt-24 md:pt-10 transition-all duration-300 ${sidebarWidth}`}>
          {/* ── Lively background layer ── */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
            {/* Soft gradient wash */}
            <div style={{ background: "radial-gradient(ellipse 65% 55% at 75% 15%, rgba(0,92,85,0.06) 0%, transparent 70%)" }} className="absolute inset-0" />
            <div style={{ background: "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(116,88,80,0.04) 0%, transparent 60%)" }} className="absolute inset-0" />

            {/* Floating animal icons – varied sizes, opacities, speeds */}
            <div className="floater absolute top-[8%] right-[12%] opacity-[0.07]" style={{ animationDuration: "12s" }}>
              <PawPrint className="w-20 h-20 text-primary" style={{ transform: "rotate(-15deg)" }} />
            </div>
            <div className="floater-drift absolute top-[22%] right-[4%] opacity-[0.05]" style={{ animationDuration: "18s", animationDelay: "2s" }}>
              <Cat className="w-16 h-16 text-primary" style={{ transform: "rotate(8deg)" }} />
            </div>
            <div className="floater-reverse absolute top-[55%] right-[9%] opacity-[0.06]" style={{ animationDuration: "20s", animationDelay: "1s" }}>
              <Dog className="w-14 h-14 text-secondary" style={{ transform: "rotate(-12deg)" }} />
            </div>
            <div className="floater absolute bottom-[18%] right-[14%] opacity-[0.05]" style={{ animationDuration: "16s", animationDelay: "3s" }}>
              <Bone className="w-12 h-12 text-tertiary" style={{ transform: "rotate(40deg)" }} />
            </div>
            <div className="floater-drift absolute top-[40%] right-[22%] opacity-[0.04]" style={{ animationDuration: "25s", animationDelay: "5s" }}>
              <Heart className="w-10 h-10 text-secondary" style={{ transform: "rotate(10deg)" }} />
            </div>
            <div className="floater-reverse absolute bottom-[35%] right-[2%] opacity-[0.05]" style={{ animationDuration: "14s", animationDelay: "4s" }}>
              <Cat className="w-14 h-14 text-primary" style={{ transform: "rotate(-20deg) scaleX(-1)" }} />
            </div>
            <div className="floater absolute top-[70%] right-[20%] opacity-[0.04]" style={{ animationDuration: "22s", animationDelay: "7s" }}>
              <Stethoscope className="w-12 h-12 text-primary" style={{ transform: "rotate(15deg)" }} />
            </div>
            <div className="floater-drift absolute top-[12%] right-[30%] opacity-[0.04]" style={{ animationDuration: "28s", animationDelay: "6s" }}>
              <PawPrint className="w-8 h-8 text-tertiary" style={{ transform: "rotate(25deg)" }} />
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Page header */}
            <header className="mb-8 md:mb-12">
              <div className="flex md:flex-row md:items-end md:justify-between gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight mb-1 md:mb-2">Bookings</h1>
                  <p className="text-sm md:text-xl text-on-surface-variant font-medium">Manage your pet's clinical schedule and history.</p>
                </div>
                {/* Desktop button — beside title */}
                <Link id="book-appointment-btn" aria-label="Book new appointment"
                  href="/booking/schedule"
                  className="hidden md:flex flex-shrink-0 px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all duration-200 items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">add_circle</span>
                  Book New Appointment
                </Link>
              </div>
              {/* Mobile button — below subtitle */}
              <Link id="book-appointment-btn-mobile" aria-label="Book new appointment"
                href="/booking/schedule"
                className="md:hidden mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all duration-200">
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                Book New Appointment
              </Link>
            </header>

            {/* Table card */}
            <section className="bg-white rounded-[2.5rem] border border-outline-variant/20 overflow-hidden shadow-xl shadow-primary/5 mb-12">
              <div className="p-8 border-b border-outline-variant/10">
                <h2 className="text-2xl font-bold text-on-surface">Booking History</h2>
              </div>

              {/* Filters — Clean & Concise */}
              <div className="px-8 py-3.5 bg-surface/50 border-b border-outline-variant/10 flex flex-wrap gap-3 items-center justify-between">
                <div className="flex gap-2.5 items-center">
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary">filter_list</span>
                    Filter By:
                  </span>
                  <select
                    id="filter-month-select"
                    aria-label="Filter by month"
                    value={filterMonth}
                    onChange={(e) => handleMonthChange(e.target.value)}
                    className="bg-white border border-outline-variant/30 rounded-xl text-xs font-bold px-3.5 py-1.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer shadow-sm hover:border-primary/40 transition-all"
                  >
                    <option value="All">All Months</option>
                    {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <select
                    id="filter-year-select"
                    aria-label="Filter by year"
                    value={filterYear}
                    onChange={(e) => handleYearChange(e.target.value)}
                    className="bg-white border border-outline-variant/30 rounded-xl text-xs font-bold px-3.5 py-1.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer shadow-sm hover:border-primary/40 transition-all"
                  >
                    <option value="All">All Years</option>
                    {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>

                {(filterMonth !== "July" || filterYear !== "2026") && (
                  <button
                    onClick={() => {
                      setFilterMonth("July");
                      setFilterYear("2026");
                      setCurrentPage(1);
                    }}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">restart_alt</span>
                    Reset Filters
                  </button>
                )}
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="min-w-[860px] w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface/40">
                      {["Patient","Service","Date Booked","Date & Time","Status","Actions"].map((h, i) => (
                        <th key={h} className={`px-8 py-4 text-xs font-bold text-primary/60 uppercase tracking-widest ${ i === 5 ? "text-center" : "" }`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10 bg-white">
                    {paginatedBookings.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-8 py-16 text-center">
                          <span className="material-symbols-outlined text-4xl text-on-surface-variant/30 mb-3 block">search_off</span>
                          <p className="text-sm font-semibold text-on-surface-variant/60">No bookings found for this period.</p>
                        </td>
                      </tr>
                    ) : paginatedBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-primary/[0.02] transition-colors">
                        <td className="px-8 py-4 whitespace-nowrap">
                          <p className="font-bold text-on-surface text-sm">{b.patient}</p>
                          <p className="text-[10px] text-on-surface-variant/70 font-medium">{b.breed}</p>
                        </td>
                        <td className="px-8 py-4 text-xs font-medium text-on-surface-variant">{b.service}</td>
                        <td className="px-8 py-4 text-xs font-medium text-on-surface-variant/70 whitespace-nowrap">{b.dateBooked}</td>
                        <td className="px-8 py-4 text-xs font-medium text-on-surface-variant whitespace-nowrap">{b.dateTime}</td>
                        <td className="px-8 py-4"><StatusBadge status={b.status} /></td>
                        <td className="px-4 py-4 text-center">
                          <button
                            id={`booking-actions-${b.id}`}
                            aria-label={`View details for ${b.patient}'s booking`}
                            onClick={() => setSelectedBooking(b)}
                            className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors"
                          >
                            <span className="material-symbols-outlined text-lg">more_vert</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-8 py-6 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 bg-surface/20">
                <p className="text-xs font-medium text-on-surface-variant/70">
                  Showing <span className="text-on-surface font-bold">{paginatedBookings.length > 0 ? (safePage - 1) * PAGE_SIZE + 1 : 0}–{Math.min(safePage * PAGE_SIZE, filteredBookings.length)}</span> of <span className="text-on-surface font-bold">{filteredBookings.length}</span> entries
                </p>
                <div className="flex items-center gap-1">
                  <button id="pagination-prev-btn" aria-label="Previous page"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="p-2 rounded-lg border border-outline-variant/30 text-on-surface-variant transition-colors disabled:opacity-30 hover:bg-primary/5">
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </button>
                  {pageNumbers.map((pg, idx) =>
                    pg === "..." ? (
                      <span key={`dots-${idx}`} className="px-2 text-on-surface-variant/40 text-sm">...</span>
                    ) : (
                      <button key={pg} id={`pagination-page-${pg}`} aria-label={`Go to page ${pg}`}
                        onClick={() => setCurrentPage(pg as number)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${safePage === pg ? "bg-primary text-white" : "hover:bg-primary/5 text-on-surface-variant"}`}>
                        {pg}
                      </button>
                    )
                  )}
                  <button id="pagination-next-btn" aria-label="Next page"
                    disabled={safePage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="p-2 rounded-lg border border-outline-variant/30 text-on-surface-variant transition-colors disabled:opacity-30 hover:bg-primary/5">
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* Dark footer — matching /home design */}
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

          <div className="max-w-6xl mx-auto px-12 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
              {/* Brand */}
              <div className="lg:col-span-6 space-y-4 max-w-md">
                <div className="flex items-center gap-3">
                  <img src="/vetflow-logo.png" alt="VetFlow Logo" className="w-10 h-10 object-contain brightness-0 invert" />
                  <span className="text-3xl font-extrabold text-[#9cf2e8] tracking-tighter">
                    VetFlow<span className="text-white opacity-40">OS</span>
                  </span>
                </div>
                <p className="text-sm text-white/60 font-medium leading-relaxed">
                  The digital foundation for modern veterinary practice. Harmonizing clinical excellence with operational precision.
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <a className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                    href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <svg className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                  </a>
                  <a className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                    href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <svg className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all group"
                    href="https://vetflow.ai" target="_blank" rel="noopener noreferrer" aria-label="Website">
                    <span className="material-symbols-outlined text-white text-lg group-hover:scale-110 transition-transform">public</span>
                  </a>
                </div>
              </div>

              {/* Platform */}
              <div className="lg:col-span-2 space-y-4">
                <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Platform</h5>
                <ul className="space-y-2.5">
                  {["Dashboard","My Pets","Bookings","Medical Records"].map((l) => (
                    <li key={l}><a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">{l}</a></li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div className="lg:col-span-2 space-y-4">
                <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Support</h5>
                <ul className="space-y-2.5">
                  {["Help Center","Clinical Guides","Contact Us"].map((l) => (
                    <li key={l}><a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">{l}</a></li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div className="lg:col-span-2 space-y-4">
                <h5 className="text-xs font-black uppercase tracking-[0.2em] text-[#9cf2e8]">Legal</h5>
                <ul className="space-y-2.5">
                  {["Privacy Policy","Terms of Use","HIPAA Compliance"].map((l) => (
                    <li key={l}><a className="text-white/50 font-bold text-xs hover:text-white transition-colors" href="#">{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em]">
                © 2026 VetFlow Technologies Inc. All Rights Reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>

      {showWizard && <BookingWizardModal onClose={() => setShowWizard(false)} />}
      {selectedBooking && (
        <AppointmentDetailModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onCancelBooking={(id) => {
            selectedBooking.status = "Cancelled";
            const found = ALL_BOOKINGS.find((b) => b.id === id);
            if (found) found.status = "Cancelled";
          }}
        />
      )}
    </>
  );
}
