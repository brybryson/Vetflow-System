"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import ClientSidebar from "@/components/ClientSidebar";
import InteractiveLottieCat from "@/components/InteractiveLottieCat";

const PET_TYPES = ["Dog", "Cat", "Rabbit"] as const;
type PetType = (typeof PET_TYPES)[number];

const BREEDS_BY_TYPE: Record<PetType, string[]> = {
  Dog: [
    "Golden Retriever",
    "Labrador Retriever",
    "German Shepherd",
    "French Bulldog",
    "Beagle",
    "Poodle (Standard / Toy)",
    "Siberian Husky",
    "Rottweiler",
    "Boxer",
    "Dachshund",
    "Pomeranian",
    "Shih Tzu",
    "Doberman Pinscher",
    "Great Dane",
    "Australian Shepherd",
    "Pembroke Welsh Corgi",
    "Yorkshire Terrier",
    "Cavalier King Charles Spaniel",
    "Miniature Schnauzer",
    "Bernese Mountain Dog",
    "Boston Terrier",
    "Havanese",
    "Cane Corso",
    "Shiba Inu",
    "Chihuahua",
    "Border Collie",
    "Pug",
    "Maltese",
    "Basset Hound",
    "Cocker Spaniel",
    "Newfoundland",
    "St. Bernard",
    "Akita",
    "Belgian Malinois",
    "Alaskan Malamute",
    "Samoyed",
    "Chow Chow",
    "Vizsla",
    "Weimaraner",
    "Staffordshire Bull Terrier",
    "Mixed Breed / Crossbreed",
  ],
  Cat: [
    "Domestic Short Hair",
    "Domestic Long Hair",
    "Tabby Cat",
    "Maine Coon",
    "Ragdoll",
    "Siamese",
    "Persian",
    "British Shorthair",
    "Bengal",
    "Sphynx",
    "Abyssinian",
    "Scottish Fold",
    "Russian Blue",
    "American Shorthair",
    "Devon Rex",
    "Oriental Shorthair",
    "Birman",
    "Norwegian Forest Cat",
    "Burmese",
    "Siberian Cat",
    "Tonkinese",
    "Turkish Angora",
    "Cornish Rex",
    "Himalayan",
    "Ragamuffin",
    "Chartreux",
    "Balinese",
    "Egyptian Mau",
    "Manx",
    "Mixed Breed / Crossbreed",
  ],
  Rabbit: [
    "Netherland Dwarf",
    "Holland Lop",
    "Mini Rex",
    "Lionhead",
    "Flemish Giant",
    "Rex",
    "English Angora",
    "French Lop",
    "Dutch Rabbit",
    "Harlequin",
    "Mini Lop",
    "Havana",
    "Californian",
    "Polish",
    "Silver Marten",
    "American Fuzzy Lop",
    "Jersey Wooly",
    "English Spot",
    "Standard Chinchilla",
    "Champagne d'Argent",
    "Mixed Breed / Crossbreed",
  ],
};

const GENDER_STATUS_OPTIONS = [
  "Male, Neutered",
  "Male, Intact",
  "Female, Spayed",
  "Female, Intact",
];

// Helper to calculate human readable age from birthdate
const calculateAgeFromBirthdate = (birthdateStr: string): string => {
  if (!birthdateStr) return "1 Year";
  const birth = new Date(birthdateStr);
  const now = new Date(2026, 6, 21); // Current system date July 2026

  if (isNaN(birth.getTime())) return "1 Year";

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years <= 0 && months <= 0) return "< 1 Month";
  if (years <= 0) return `${months} ${months === 1 ? "Mo" : "Mos"}`;
  if (months === 0) return `${years} ${years === 1 ? "Year" : "Years"}`;
  return `${years} ${years === 1 ? "Year" : "Years"}, ${months} ${months === 1 ? "Mo" : "Mos"}`;
};

// Format YYYY-MM-DD to readable date
const formatDisplayDate = (dateStr: string): string => {
  if (!dateStr) return "Select date";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
};

// Client-side Image Compression Helper
const compressAndOptimizeImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please upload a valid image file (PNG, JPEG, WebP)."));
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target?.result as string;
      img.onload = () => {
        const maxWidth = 800;
        const maxHeight = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          resolve(img.src);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.82);
        resolve(optimizedDataUrl);
      };
      img.onerror = () => reject(new Error("Failed to load image file."));
    };
    reader.onerror = () => reject(new Error("Failed to read image file."));
  });
};

export default function RegisterCompanionPage() {
  const router = useRouter();

  // ── Layout & Sidebar States ───────────────────────────────────────────────
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // ── Registration Form States ───────────────────────────────────────────────
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState<PetType>("Dog");
  const [petBreed, setPetBreed] = useState("");
  const [showBreedDropdown, setShowBreedDropdown] = useState(false);

  const [birthdate, setBirthdate] = useState("");
  const [calculatedAge, setCalculatedAge] = useState("");
  const [genderStatus, setGenderStatus] = useState("");
  const [petPhoto, setPetPhoto] = useState("");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const breedContainerRef = useRef<HTMLDivElement>(null);
  const sidebarWidth = sidebarCollapsed ? "md:ml-[72px]" : "md:ml-64";

  // Recalculate age whenever birthdate changes; clear when empty
  useEffect(() => {
    if (birthdate) {
      setCalculatedAge(calculateAgeFromBirthdate(birthdate));
    } else {
      setCalculatedAge("");
    }
  }, [birthdate]);

  // Click outside to close breed dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        breedContainerRef.current &&
        !breedContainerRef.current.contains(event.target as Node)
      ) {
        setShowBreedDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered Breeds for live search
  const getFilteredBreeds = () => {
    const breedList = BREEDS_BY_TYPE[petType] || BREEDS_BY_TYPE["Dog"];
    if (!petBreed.trim()) return breedList;
    return breedList.filter((b) => b.toLowerCase().includes(petBreed.toLowerCase()));
  };

  // Submit Handler
  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName.trim() || !petBreed.trim() || !birthdate || !genderStatus) return;
    setShowConfirmModal(true);
  };

  const confirmRegistration = () => {
    setShowConfirmModal(false);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessToast(true);
      setTimeout(() => {
        router.push("/pets");
      }, 2000);
    }, 600);
  };

  const defaultPlaceholderImg =
    petType === "Dog"
      ? "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=800&fit=crop&auto=format"
      : petType === "Cat"
      ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=800&fit=crop&auto=format"
      : "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&h=800&fit=crop&auto=format";

  const displayPhoto = petPhoto.trim() || defaultPlaceholderImg;

  return (
    <>
      {/* Material Symbols Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        rel="stylesheet"
      />

      <style jsx global>{`
        .pet-card-shadow {
          box-shadow: 0 16px 40px -8px rgba(0, 92, 85, 0.08);
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .pet-card-shadow:hover {
          box-shadow: 0 24px 48px -12px rgba(0, 92, 85, 0.16);
          transform: translateY(-3px);
        }
      `}</style>

      <div className="bg-surface text-on-surface font-sans selection:bg-primary/20 min-h-screen overflow-x-hidden relative">
        {/* ── Shared Client Sidebar ───────────────────────────────────────────── */}
        <ClientSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((v) => !v)}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />

        {/* ── Mobile Top Header Strip ────────────────────────────────────────── */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-white border-b border-outline-variant/15 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              id="mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setMobileSidebarOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all text-on-surface-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
            <div className="flex items-center gap-2">
              <img src="/vetflow-logo.png" alt="VetFlow" className="w-7 h-7 object-contain" />
              <span className="font-extrabold text-base text-primary tracking-tight">VetFlow</span>
            </div>
          </div>
        </div>

        {/* ── Main Canvas ────────────────────────────────────────────────────── */}
        <main
          id="main-content"
          className={`relative min-h-screen pb-24 px-6 md:px-14 lg:px-16 pt-24 md:pt-10 transition-all duration-300 ${sidebarWidth}`}
        >
          {/* Ambient Background Layer */}
          <div className="fixed inset-0 pointer-events-none bg-gradient-to-br from-primary/[0.03] via-transparent to-secondary/[0.03] z-0" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Back to My Pets Breadcrumb */}
            <div className="mb-3 flex items-center justify-between">
              <Link
                id="back-to-my-pets-link"
                href="/pets"
                className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group cursor-pointer"
              >
                <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1">
                  arrow_back
                </span>
                Back to My Pets
              </Link>
            </div>

            {/* Page Header */}
            <header className="mb-8 md:mb-10">
              <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight mb-2 font-heading">
                Register Companion
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant/80 font-medium">
                Register your pet to manage their health records and clinical visits.
              </p>
            </header>

            {/* ── Grid Layout: Form on Left (col-span-7), Live View Card on Right (col-span-5) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
              
              {/* ── LEFT COLUMN: Clean Registration Form ── */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmitRegistration}
                  className="bg-white p-7 md:p-10 rounded-[2.5rem] border border-outline-variant/15 shadow-2xl shadow-primary/[0.03] space-y-7"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-outline-variant/15">
                    <div>
                      <h2 className="text-2xl font-bold text-on-surface tracking-tight font-heading">
                        Companion Details
                      </h2>
                      <p className="text-xs font-semibold text-on-surface-variant/60 mt-0.5">
                        Fill in all required fields marked with *
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined text-xl">pets</span>
                    </div>
                  </div>

                  {/* 1. Pet Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-pet-name" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Pet Name *
                    </label>
                    <input
                      id="register-pet-name"
                      type="text"
                      placeholder="e.g. Bruno, Luna, Charlie"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="px-4 py-3 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-bold transition-all"
                      required
                    />
                  </div>

                  {/* 2. Pet Type Selector Cards */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Pet Type *
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {/* Dog */}
                      {(["Dog", "Cat", "Rabbit"] as const).map((type) => {
                        const isSelected = petType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setPetType(type)}
                            className={`py-3.5 px-4 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-2 cursor-pointer ${
                              isSelected
                                ? "bg-primary text-white border-primary shadow-md shadow-primary/20 scale-[1.02]"
                                : "bg-surface-container-low/50 border-outline-variant/30 text-on-surface-variant hover:bg-surface-container"
                            }`}
                          >
                            {/* Full-body front-facing silhouettes */}
                            {type === "Dog" && (
                              <svg viewBox="0 0 64 64" fill="currentColor" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                {/* Floppy left ear */}
                                <ellipse cx="13" cy="24" rx="7" ry="11" transform="rotate(18 13 24)"/>
                                {/* Floppy right ear */}
                                <ellipse cx="51" cy="24" rx="7" ry="11" transform="rotate(-18 51 24)"/>
                                {/* Head */}
                                <circle cx="32" cy="23" r="14"/>
                                {/* Body */}
                                <ellipse cx="32" cy="46" rx="16" ry="15"/>
                                {/* Left paw */}
                                <ellipse cx="20" cy="61" rx="7" ry="4"/>
                                {/* Right paw */}
                                <ellipse cx="44" cy="61" rx="7" ry="4"/>
                              </svg>
                            )}
                            {type === "Cat" && (
                              <svg viewBox="0 0 64 64" fill="currentColor" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                {/* Left pointed ear */}
                                <polygon points="14,18 20,2 28,18"/>
                                {/* Right pointed ear */}
                                <polygon points="36,18 44,2 50,18"/>
                                {/* Head */}
                                <circle cx="32" cy="26" r="14"/>
                                {/* Body */}
                                <ellipse cx="32" cy="48" rx="15" ry="14"/>
                                {/* Left paw */}
                                <ellipse cx="20" cy="61" rx="6" ry="3.5"/>
                                {/* Right paw */}
                                <ellipse cx="44" cy="61" rx="6" ry="3.5"/>
                                {/* Tail arc */}
                                <path d="M46 54 Q60 46 58 34 Q56 26 50 30" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round"/>
                              </svg>
                            )}
                            {type === "Rabbit" && (
                              <svg viewBox="0 0 64 64" fill="currentColor" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                {/* Long left ear */}
                                <ellipse cx="21" cy="9" rx="6" ry="14" transform="rotate(-10 21 9)"/>
                                {/* Long right ear */}
                                <ellipse cx="43" cy="9" rx="6" ry="14" transform="rotate(10 43 9)"/>
                                {/* Head */}
                                <circle cx="32" cy="28" r="13"/>
                                {/* Body (rounder, chubbier) */}
                                <ellipse cx="32" cy="48" rx="15" ry="14"/>
                                {/* Left foot (larger) */}
                                <ellipse cx="19" cy="61" rx="8" ry="4"/>
                                {/* Right foot (larger) */}
                                <ellipse cx="45" cy="61" rx="8" ry="4"/>
                              </svg>
                            )}
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Searchable Breed Input with Dropdown (No Numbers Allowed) */}
                  <div className="flex flex-col gap-1.5 relative" ref={breedContainerRef}>
                    <label htmlFor="register-pet-breed" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Breed *
                    </label>
                    <input
                      id="register-pet-breed"
                      type="text"
                      placeholder={`Type or select ${petType.toLowerCase()} breed...`}
                      value={petBreed}
                      onFocus={() => setShowBreedDropdown(true)}
                      onChange={(e) => {
                        // Disallow numbers
                        const sanitized = e.target.value.replace(/[0-9]/g, "");
                        setPetBreed(sanitized);
                        setShowBreedDropdown(true);
                      }}
                      className="px-4 py-3 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-bold transition-all"
                      required
                    />
                    {showBreedDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-outline-variant/30 rounded-xl shadow-xl z-30 max-h-52 overflow-y-auto divide-y divide-outline-variant/10">
                        {getFilteredBreeds().map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setPetBreed(b);
                              setShowBreedDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-on-surface hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                          >
                            {b}
                          </button>
                        ))}
                        {getFilteredBreeds().length === 0 && (
                          <div className="px-4 py-3 text-xs text-on-surface-variant/60">
                            Custom breed name accepted.
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 4. Birthdate & Calculated Age */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="register-pet-birthdate" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                        Birthdate *
                      </label>
                      <input
                        id="register-pet-birthdate"
                        type="date"
                        value={birthdate}
                        onChange={(e) => setBirthdate(e.target.value)}
                        className="px-4 h-[46px] bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-bold font-[inherit] cursor-pointer"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                        Calculated Age
                      </label>
                      <div className="px-4 h-[46px] bg-surface-container-low/60 border border-outline-variant/30 rounded-xl text-sm font-bold flex items-center">
                        <span className={calculatedAge ? "text-on-surface" : "text-on-surface-variant/40"}>
                          {calculatedAge || "Auto-calculated"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 5. Gender & Reproductive Status Options */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-gender-status" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Gender &amp; Status *
                    </label>
                    <select
                      id="register-gender-status"
                      value={genderStatus}
                      onChange={(e) => setGenderStatus(e.target.value)}
                      className="px-4 py-3 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-bold cursor-pointer"
                      required
                    >
                      <option value="">Select gender and status</option>
                      {GENDER_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 6. Companion Photo Upload Dropzone */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant/15">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Companion Photo
                    </label>
                    <p className="text-[11px] text-on-surface-variant/60 font-medium -mt-1">
                      PNG, JPEG, WebP files are accepted
                    </p>
                    <div className="flex items-center justify-between p-3.5 bg-surface-container-low/60 rounded-2xl border border-outline-variant/20 mt-1">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shadow-xs border border-outline-variant/20 flex-shrink-0 flex items-center justify-center text-primary">
                          {petPhoto ? (
                            <img src={petPhoto} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <span className="material-symbols-outlined text-2xl">pets</span>
                          )}
                        </div>
                        <span className="text-xs font-bold text-on-surface">
                          {petPhoto ? "Photo uploaded & optimized" : "No photo uploaded yet"}
                        </span>
                      </div>
                      <label className="px-4 py-2.5 bg-white hover:bg-primary/5 text-primary border border-primary/20 text-xs font-bold rounded-xl cursor-pointer shadow-xs transition-all flex items-center gap-1.5 flex-shrink-0">
                        <span className="material-symbols-outlined text-base">cloud_upload</span>
                        {isOptimizing ? "Uploading..." : "Upload Photo"}
                        <input
                          type="file"
                          accept="image/png, image/jpeg, image/jpg, image/webp"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            try {
                              setIsOptimizing(true);
                              const optimizedUrl = await compressAndOptimizeImage(file);
                              setPetPhoto(optimizedUrl);
                            } catch (err: any) {
                              alert(err?.message || "Please upload a valid image file.");
                            } finally {
                              setIsOptimizing(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Form Action Buttons */}
                  <div className="pt-4 flex items-center justify-end gap-3 border-t border-outline-variant/15">
                    <Link
                      href="/pets"
                      className="px-6 py-3 border border-outline-variant/30 text-on-surface-variant text-xs font-bold rounded-xl hover:bg-surface-container transition-all cursor-pointer"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      disabled={isOptimizing || isSubmitting}
                      className="px-7 py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md shadow-primary/20 hover:bg-primary-container active:scale-95 transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">add_circle</span>
                      {isSubmitting ? "Registering..." : "Register Companion"}
                    </button>
                  </div>
                </form>
              </div>

              {/* ── RIGHT COLUMN: Live Passport Identity Preview Card (Matches /pets cards) ── */}
              <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-10">
                <div className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-primary">badge</span>
                  Live Pet Card Preview
                </div>

                <article className="pet-card-shadow bg-white border border-outline-variant/20 rounded-[2.5rem] overflow-hidden flex flex-col min-h-[400px] group">
                  {/* Portrait Pane */}
                  <div className="w-full relative bg-surface-container flex flex-col overflow-hidden min-h-[280px] flex-shrink-0">
                    <div className="absolute inset-0 z-0">
                      <img
                        src={displayPhoto}
                        alt={petName || "Companion Preview"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/30 to-transparent" />
                    </div>

                    {/* Bottom Portrait Typography */}
                    <div className="relative z-10 p-6 md:p-8 mt-auto">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-black uppercase tracking-widest text-white mb-2 shadow-sm">
                        <span
                          className="material-symbols-outlined text-xs transition-transform duration-300 group-hover:rotate-12"
                          style={{ fontVariationSettings: '"FILL" 1' }}
                        >
                          pets
                        </span>
                        Pet Profile
                      </div>
                      <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter drop-shadow-sm font-heading truncate">
                        {petName || "Companion Name"}
                      </h3>
                      <p className="text-white/90 text-xs font-semibold mt-1">
                        {petType} • {petBreed || "Select Breed"}
                      </p>
                    </div>
                  </div>

                  {/* Specs Breakdown Right/Bottom Pane */}
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-between bg-white relative overflow-hidden">
                    {/* Watermark Background Icon */}
                    <div
                      className="absolute -bottom-6 -right-6 text-primary pointer-events-none select-none z-0 transform -rotate-12 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 opacity-[0.07] group-hover:opacity-[0.14]"
                      aria-hidden="true"
                    >
                      {petType === "Dog" && (
                        <svg viewBox="0 0 64 64" fill="currentColor" className="w-52 h-52 block" xmlns="http://www.w3.org/2000/svg">
                          <ellipse cx="13" cy="24" rx="7" ry="11" transform="rotate(18 13 24)"/>
                          <ellipse cx="51" cy="24" rx="7" ry="11" transform="rotate(-18 51 24)"/>
                          <circle cx="32" cy="23" r="14"/>
                          <ellipse cx="32" cy="46" rx="16" ry="15"/>
                          <ellipse cx="20" cy="61" rx="7" ry="4"/>
                          <ellipse cx="44" cy="61" rx="7" ry="4"/>
                        </svg>
                      )}
                      {petType === "Cat" && (
                        <svg viewBox="0 0 64 64" fill="currentColor" className="w-52 h-52 block" xmlns="http://www.w3.org/2000/svg">
                          <polygon points="14,18 20,2 28,18"/>
                          <polygon points="36,18 44,2 50,18"/>
                          <circle cx="32" cy="26" r="14"/>
                          <ellipse cx="32" cy="48" rx="15" ry="14"/>
                          <ellipse cx="20" cy="61" rx="6" ry="3.5"/>
                          <ellipse cx="44" cy="61" rx="6" ry="3.5"/>
                          <path d="M46 54 Q60 46 58 34 Q56 26 50 30" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round"/>
                        </svg>
                      )}
                      {petType === "Rabbit" && (
                        <svg viewBox="0 0 64 64" fill="currentColor" className="w-52 h-52 block" xmlns="http://www.w3.org/2000/svg">
                          <ellipse cx="21" cy="9" rx="6" ry="14" transform="rotate(-10 21 9)"/>
                          <ellipse cx="43" cy="9" rx="6" ry="14" transform="rotate(10 43 9)"/>
                          <circle cx="32" cy="28" r="13"/>
                          <ellipse cx="32" cy="48" rx="15" ry="14"/>
                          <ellipse cx="19" cy="61" rx="8" ry="4"/>
                          <ellipse cx="45" cy="61" rx="8" ry="4"/>
                        </svg>
                      )}
                    </div>

                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center justify-between pb-3 border-b border-outline-variant/15">
                        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                          Identity Ledger
                        </span>
                      </div>

                      {/* Clean Spec Items Grid */}
                      <div className="space-y-3">
                        <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-on-surface-variant/70">
                            <span className="material-symbols-outlined text-base text-primary">cake</span>
                            <span className="text-xs font-semibold">Age</span>
                          </div>
                          <span className={`text-xs font-bold ${calculatedAge ? "text-on-surface" : "text-on-surface-variant/30"}`}>
                            {calculatedAge || "—"}
                          </span>
                        </div>

                        <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-on-surface-variant/70">
                            <span className="material-symbols-outlined text-base text-primary">calendar_today</span>
                            <span className="text-xs font-semibold">Birthdate</span>
                          </div>
                          <span className={`text-xs font-bold ${birthdate ? "text-on-surface" : "text-on-surface-variant/30"}`}>
                            {birthdate ? formatDisplayDate(birthdate) : "—"}
                          </span>
                        </div>

                        <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-on-surface-variant/70">
                            <span className="material-symbols-outlined text-base text-primary">wc</span>
                            <span className="text-xs font-semibold">Gender / Status</span>
                          </div>
                          <span className={`text-xs font-bold ${genderStatus ? "text-on-surface" : "text-on-surface-variant/30"}`}>
                            {genderStatus || "—"}
                          </span>
                        </div>

                        <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-on-surface-variant/70">
                            <span className="material-symbols-outlined text-base text-primary">event</span>
                            <span className="text-xs font-semibold">Registration Date</span>
                          </div>
                          <span className="text-xs font-bold text-on-surface">Jul 21, 2026</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>

            </div>
          </div>
        </main>

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setShowConfirmModal(false)} />
            <div className="relative bg-white w-full max-w-[460px] mx-auto rounded-[2.5rem] shadow-2xl overflow-hidden border border-outline-variant/20">
              <div className="p-6 md:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative w-20 h-20 rounded-full p-1 bg-white shadow-md ring-1 ring-outline-variant/20 mb-4">
                    <img
                      src={displayPhoto}
                      alt={petName || "Companion Preview"}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <h3 className="text-2xl font-black text-on-surface tracking-tight">
                    Confirming <span className="text-primary">{petName || "Companion"}&apos;s</span>
                  </h3>
                  <p className="text-xs text-on-surface-variant/70 font-medium mt-1">Review companion details before registering</p>
                </div>

                <div className="bg-surface-container-low/50 rounded-2xl p-5 border border-outline-variant/15 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-outline-variant/10">
                      <span className="material-symbols-outlined text-xl">pets</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-on-surface-variant/60 uppercase tracking-wider">Type & Breed</p>
                      <p className="text-sm font-bold text-on-surface">{petType} • {petBreed || "—"}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-outline-variant/10">
                        <span className="material-symbols-outlined text-xl">cake</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-on-surface-variant/60 uppercase tracking-wider">Age</p>
                        <p className="text-sm font-bold text-on-surface">{calculatedAge || "—"}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-outline-variant/10">
                        <span className="material-symbols-outlined text-xl">wc</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-on-surface-variant/60 uppercase tracking-wider">Gender / Status</p>
                        <p className="text-sm font-bold text-on-surface">{genderStatus || "—"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary ring-1 ring-outline-variant/10">
                      <span className="material-symbols-outlined text-xl">calendar_today</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-on-surface-variant/60 uppercase tracking-wider">Birthdate</p>
                      <p className="text-sm font-bold text-on-surface">{birthdate ? formatDisplayDate(birthdate) : "—"}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={confirmRegistration}
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-[0_8px_20px_-6px_rgba(0,92,85,0.35)] hover:shadow-[0_12px_24px_-6px_rgba(0,92,85,0.45)] transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    {isSubmitting ? "Registering..." : "Confirm & Register"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfirmModal(false)}
                    className="w-full py-2.5 bg-transparent text-on-surface-variant hover:text-on-surface font-semibold transition-colors text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Go Back &amp; Edit Details
                  </button>
                </div>
              </div>

              <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[90%] h-3 bg-outline-variant/10 blur-lg rounded-full -z-10" />
            </div>
          </div>
        )}

        {/* Success Toast / Notification Overlay */}
        {showSuccessToast && (
          <div className="fixed bottom-8 right-8 z-50 bg-primary text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>
              check_circle
            </span>
            <div>
              <p className="text-sm font-bold">Registration Complete!</p>
              <p className="text-xs opacity-90">{petName || "Companion"} has been added to your ledger.</p>
            </div>
          </div>
        )}

        {/* ── Footer ──────────────────────────────────────────────────────────── */}
        <footer className={`bg-on-surface text-white relative overflow-visible pb-12 pt-12 text-left transition-all duration-300 ${sidebarWidth}`}>
          <Script
            src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.9.14/dist/dotlottie-wc.js"
            type="module"
            strategy="lazyOnload"
          />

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
                  <li><Link href="/pets" className="hover:text-white transition-colors">My Pets</Link></li>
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
