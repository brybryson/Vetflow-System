"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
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

interface PetIdentity {
  id: string;
  refId: string;
  name: string;
  petType: PetType;
  breed: string;
  birthdate: string; // YYYY-MM-DD
  age: string;
  genderStatus: string;
  regDate: string;
  status: "Active Patient" | "Inactive";
  img: string;
}

const INITIAL_PETS: PetIdentity[] = [
  {
    id: "bruno",
    refId: "#PD-00001",
    name: "Bruno",
    petType: "Dog",
    breed: "Golden Retriever",
    birthdate: "2023-03-15",
    age: "3 Years, 4 Mos",
    genderStatus: "Male, Neutered",
    regDate: "Nov 15, 2023",
    status: "Active Patient",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=800&fit=crop&auto=format",
  },
  {
    id: "luna",
    refId: "#PD-00002",
    name: "Luna",
    petType: "Cat",
    breed: "Tabby Cat",
    birthdate: "2023-11-10",
    age: "2 Years, 8 Mos",
    genderStatus: "Female, Spayed",
    regDate: "Jan 05, 2024",
    status: "Active Patient",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=800&fit=crop&auto=format",
  },
  {
    id: "oliver",
    refId: "#PD-00003",
    name: "Oliver",
    petType: "Rabbit",
    breed: "Holland Lop",
    birthdate: "2025-05-10",
    age: "1 Year, 2 Mos",
    genderStatus: "Male, Intact",
    regDate: "Mar 22, 2024",
    status: "Active Patient",
    img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&h=800&fit=crop&auto=format",
  },
  {
    id: "milo",
    refId: "#PD-00004",
    name: "Milo",
    petType: "Cat",
    breed: "Maine Coon Cat",
    birthdate: "2021-06-20",
    age: "5 Years, 1 Mo",
    genderStatus: "Male, Neutered",
    regDate: "Feb 10, 2024",
    status: "Active Patient",
    img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&h=800&fit=crop&auto=format",
  },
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
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
};

// Helper to compress and optimize images on client side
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
            width = maxHeight;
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

export default function PetsPage() {
  // ── Layout & Sidebar States ───────────────────────────────────────────────
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // ── Registry Data & Filter States ──────────────────────────────────────────
  const [pets, setPets] = useState<PetIdentity[]>(INITIAL_PETS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState(1);
  const [isOptimizing, setIsOptimizing] = useState(false);

  // ── Modal States ───────────────────────────────────────────────────────────
  const [editingPet, setEditingPet] = useState<PetIdentity | null>(null);
  const [showBreedDropdownEdit, setShowBreedDropdownEdit] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newPetName, setNewPetName] = useState("");
  const [newPetType, setNewPetType] = useState<PetType>("Dog");
  const [newPetBreed, setNewPetBreed] = useState("");
  const [showBreedDropdownNew, setShowBreedDropdownNew] = useState(false);
  const [newPetBirthdate, setNewPetBirthdate] = useState("2024-01-15");
  const [newPetGenderStatus, setNewPetGenderStatus] = useState("Male, Neutered");
  const [newPetImg, setNewPetImg] = useState("");

  const sidebarWidth = sidebarCollapsed ? "md:ml-[72px]" : "md:ml-64";

  // Breed Dropdown Ref handling
  const breedContainerRefEdit = useRef<HTMLDivElement>(null);
  const breedContainerRefNew = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        breedContainerRefEdit.current &&
        !breedContainerRefEdit.current.contains(event.target as Node)
      ) {
        setShowBreedDropdownEdit(false);
      }
      if (
        breedContainerRefNew.current &&
        !breedContainerRefNew.current.contains(event.target as Node)
      ) {
        setShowBreedDropdownNew(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered Pets
  const filteredPets = pets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.refId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPet) return;
    setPets((prev) =>
      prev.map((p) => (p.id === editingPet.id ? editingPet : p))
    );
    setEditingPet(null);
  };

  const handleAddPet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetName.trim() || !newPetBreed.trim() || !newPetBirthdate) return;

    const todayStr = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    const nextNum = (pets.length + 1).toString().padStart(5, "0");
    const newRefId = `#PD-${nextNum}`;
    const calculatedAge = calculateAgeFromBirthdate(newPetBirthdate);

    const newPetObj: PetIdentity = {
      id: `pet-${Date.now()}`,
      refId: newRefId,
      name: newPetName.trim(),
      petType: newPetType,
      breed: newPetBreed.trim(),
      birthdate: newPetBirthdate,
      age: calculatedAge,
      genderStatus: newPetGenderStatus,
      regDate: todayStr,
      status: "Active Patient",
      img:
        newPetImg.trim() ||
        "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&h=800&fit=crop&auto=format",
    };

    setPets((prev) => [...prev, newPetObj]);
    setNewPetName("");
    setNewPetType("Dog");
    setNewPetBreed("");
    setNewPetBirthdate("2024-01-15");
    setNewPetImg("");
    setShowAddModal(false);
  };

  // Filter breeds dynamically based on search query & species
  const getFilteredBreeds = (species: PetType, query: string) => {
    const breedList = BREEDS_BY_TYPE[species] || BREEDS_BY_TYPE["Dog"];
    if (!query.trim()) return breedList;
    return breedList.filter((b) => b.toLowerCase().includes(query.toLowerCase()));
  };

  return (
    <>
      {/* Google Material Symbols Font */}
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
          {/* Subtle Ambient Background Layer */}
          <div className="fixed inset-0 pointer-events-none bg-gradient-to-br from-primary/[0.03] via-transparent to-secondary/[0.03] z-0" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header Title & Search Row */}
            <header className="mb-8 md:mb-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight mb-1 md:mb-2 font-heading">
                    My Pets
                  </h1>
                  <p className="text-lg md:text-xl text-on-surface-variant/80 font-medium">
                    Manage medical profiles, care records, and details for all your pets.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                  <div className="relative group w-full sm:w-72">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline group-focus-within:text-primary transition-colors">
                      search
                    </span>
                    <input
                      id="pet-search-input"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search registry by pet or breed..."
                      className="w-full pl-12 pr-4 py-2.5 bg-white border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs font-semibold outline-none transition-all placeholder:text-outline/60 shadow-xs"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface text-xs font-bold"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <Link
                    id="register-new-pet-btn"
                    href="/pets/register"
                    className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-container active:scale-[0.98] transition-all shadow-md shadow-primary/20 cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">add_circle</span>
                    Register New Pet
                  </Link>
                </div>
              </div>
            </header>

            {/* Passport Identity Grid */}
            {filteredPets.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-outline-variant/20 shadow-sm">
                <span className="material-symbols-outlined text-5xl text-outline/40 mb-3">pets</span>
                <h3 className="text-xl font-bold text-on-surface mb-1">No companion records found</h3>
                <p className="text-xs text-on-surface-variant/70 mb-6">
                  No registered pets match "{searchQuery}". Try a different keyword or add a new pet.
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold shadow-sm hover:bg-primary-container transition-all cursor-pointer"
                >
                  Register New Pet
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {filteredPets.map((pet) => (
                  <article
                    key={pet.id}
                    className="pet-card-shadow bg-white border border-outline-variant/20 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row min-h-[420px] group"
                  >
                    {/* ── Left Pane: Pet Portrait Card ── */}
                    <div className="w-full md:w-[44%] relative bg-surface-container flex flex-col overflow-hidden group/portrait min-h-[380px] md:min-h-0 flex-shrink-0">
                      <div className="absolute inset-0 z-0">
                        <img
                          src={pet.img}
                          alt={`${pet.name} - ${pet.breed}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/portrait:scale-105"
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
                        <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter drop-shadow-sm font-heading">
                          {pet.name}
                        </h3>
                        <p className="text-white/90 text-xs font-semibold mt-1">
                          {pet.petType} • {pet.breed}
                        </p>
                      </div>
                    </div>

                    {/* ── Right Pane: Specs Breakdown & Action Button ── */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between bg-white relative overflow-hidden">
                      {/* Visible Ambient Watermark Background Icon */}
                      <div
                        className="absolute -bottom-6 -right-6 text-primary pointer-events-none select-none z-0 transform -rotate-12 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 opacity-[0.07] group-hover:opacity-[0.14]"
                        aria-hidden="true"
                      >
                        {pet.petType === "Dog" && (
                          <svg viewBox="0 0 64 64" fill="currentColor" className="w-52 h-52 block" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="13" cy="24" rx="7" ry="11" transform="rotate(18 13 24)"/>
                            <ellipse cx="51" cy="24" rx="7" ry="11" transform="rotate(-18 51 24)"/>
                            <circle cx="32" cy="23" r="14"/>
                            <ellipse cx="32" cy="46" rx="16" ry="15"/>
                            <ellipse cx="20" cy="61" rx="7" ry="4"/>
                            <ellipse cx="44" cy="61" rx="7" ry="4"/>
                          </svg>
                        )}
                        {pet.petType === "Cat" && (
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
                        {pet.petType === "Rabbit" && (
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
                        {/* Header row with inline Edit button */}
                        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/15">
                          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                            Identity Ledger
                          </span>
                          <button
                            id={`edit-pet-${pet.id}-btn`}
                            onClick={() => setEditingPet({ ...pet })}
                            aria-label="Edit pet identity"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/8 hover:bg-primary hover:text-white text-primary text-[10px] font-bold transition-all duration-200 cursor-pointer active:scale-95"
                          >
                            <span className="material-symbols-outlined text-sm leading-none">edit</span>
                            Edit
                          </button>
                        </div>

                        {/* Spec Items Grid */}
                        <div className="space-y-3">
                          <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-on-surface-variant/70">
                              <span className="material-symbols-outlined text-base text-primary">cake</span>
                              <span className="text-xs font-semibold">Age</span>
                            </div>
                            <span className="text-xs font-bold text-on-surface">{pet.age}</span>
                          </div>

                          <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-on-surface-variant/70">
                              <span className="material-symbols-outlined text-base text-primary">wc</span>
                              <span className="text-xs font-semibold">Gender / Status</span>
                            </div>
                            <span className="text-xs font-bold text-on-surface">{pet.genderStatus}</span>
                          </div>

                          <div className="p-3 rounded-2xl bg-surface-container-low/50 border border-outline-variant/15 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-on-surface-variant/70">
                              <span className="material-symbols-outlined text-base text-primary">event</span>
                              <span className="text-xs font-semibold">Registered</span>
                            </div>
                            <span className="text-xs font-bold text-on-surface">{pet.regDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Minimalist Pagination */}
            <div className="mt-16 flex items-center justify-center gap-2">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className={`w-10 h-10 flex items-center justify-center text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activePage === page
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-white border border-outline-variant/20 hover:bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {page}
                </button>
              ))}
              <span className="px-2 text-outline/40 font-bold">...</span>
              <button
                onClick={() => setActivePage((prev) => (prev < 3 ? prev + 1 : 1))}
                className="flex items-center gap-1 px-4 h-10 rounded-xl bg-white border border-outline-variant/20 hover:bg-surface-container transition-colors text-primary font-bold text-xs group cursor-pointer"
              >
                Next
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  chevron_right
                </span>
              </button>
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

          {/* Interactive Lottie Cat */}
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

      {/* ── Edit Identity Modal ────────────────────────────────────────────── */}
      {editingPet && (
        <div
          id="edit-identity-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        >
          <div
            className="fixed inset-0 bg-on-surface/25 backdrop-blur-sm transition-opacity"
            onClick={() => {
              setShowBreedDropdownEdit(false);
              setEditingPet(null);
            }}
          />
          <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col md:flex-row min-h-[520px] max-h-[90vh] z-10 border-none">
            {/* ── Left Pane: Pet Portrait ── */}
            <div className="w-full md:w-[44%] relative bg-surface-container flex flex-col overflow-hidden group min-h-[260px] md:min-h-0 flex-shrink-0">
              <div className="absolute inset-0 z-0">
                <img
                  src={editingPet.img}
                  alt={editingPet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent" />
              </div>
              <div className="relative z-10 p-8 mt-auto">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-black uppercase tracking-widest text-white mb-3 shadow-sm">
                  <span
                    className="material-symbols-outlined text-xs transition-transform duration-300 group-hover:rotate-12"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    pets
                  </span>
                  Pet Profile
                </div>
                <h4 className="text-5xl font-black text-white tracking-tighter drop-shadow-sm font-heading">
                  {editingPet.name}
                </h4>
                <p className="text-white/90 text-xs font-semibold mt-2">
                  {editingPet.petType} • {editingPet.breed}
                </p>
              </div>
            </div>

            {/* ── Right Pane: Details Form ── */}
            <form
              onSubmit={handleSaveEdit}
              className="flex-1 flex flex-col min-h-0 overflow-hidden bg-white relative"
            >
              <div className="px-8 md:px-10 pt-8 pb-6 flex-1 flex flex-col overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight font-heading">
                      Edit Identity
                    </h3>
                    <p className="text-on-surface-variant/60 text-xs mt-0.5 font-medium">
                      Update official registry records for {editingPet.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBreedDropdownEdit(false);
                      setEditingPet(null);
                    }}
                    className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors cursor-pointer"
                    aria-label="Close"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {/* Pet Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Pet Name *
                    </label>
                    <input
                      type="text"
                      value={editingPet.name}
                      onChange={(e) => setEditingPet({ ...editingPet, name: e.target.value })}
                      className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold"
                      required
                    />
                  </div>

                  {/* Pet Type (Dog, Cat, Rabbit) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Pet Type *
                    </label>
                    <select
                      value={editingPet.petType}
                      onChange={(e) => {
                        const newType = e.target.value as PetType;
                        setEditingPet({ ...editingPet, petType: newType });
                      }}
                      className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                      required
                    >
                      {PET_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Breed Searchable Input with Dropdown (No numbers allowed) */}
                  <div className="flex flex-col gap-1.5 relative" ref={breedContainerRefEdit}>
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Breed *
                    </label>
                    <input
                      type="text"
                      value={editingPet.breed}
                      onFocus={() => setShowBreedDropdownEdit(true)}
                      onChange={(e) => {
                        // Disallow typing numbers
                        const sanitized = e.target.value.replace(/[0-9]/g, "");
                        setEditingPet({ ...editingPet, breed: sanitized });
                        setShowBreedDropdownEdit(true);
                      }}
                      placeholder="Type or select breed..."
                      className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold"
                      required
                    />
                    {showBreedDropdownEdit && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-outline-variant/30 rounded-xl shadow-xl z-30 max-h-48 overflow-y-auto divide-y divide-outline-variant/10">
                        {getFilteredBreeds(editingPet.petType, editingPet.breed).map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setEditingPet({ ...editingPet, breed: b });
                              setShowBreedDropdownEdit(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-on-surface hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                          >
                            {b}
                          </button>
                        ))}
                        {getFilteredBreeds(editingPet.petType, editingPet.breed).length === 0 && (
                          <div className="px-4 py-3 text-xs text-on-surface-variant/60">
                            No breed matches found. Custom breed name accepted.
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Birthdate */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Birthdate *
                    </label>
                    <input
                      type="date"
                      value={editingPet.birthdate}
                      onChange={(e) => {
                        const bdate = e.target.value;
                        const newAge = calculateAgeFromBirthdate(bdate);
                        setEditingPet({ ...editingPet, birthdate: bdate, age: newAge });
                      }}
                      className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                      required
                    />
                  </div>

                  {/* Gender & Reproductive Status Select Choices */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Gender &amp; Status *
                    </label>
                    <select
                      value={editingPet.genderStatus}
                      onChange={(e) => setEditingPet({ ...editingPet, genderStatus: e.target.value })}
                      className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                      required
                    >
                      {GENDER_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* ── Photo Upload ── */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                      Companion Photo
                    </label>
                    <p className="text-[10px] text-on-surface-variant/60 font-medium -mt-1">
                      PNG, JPEG, WebP files are accepted
                    </p>
                    <div className="flex items-center justify-between p-3 bg-surface-container-low/60 rounded-2xl border border-outline-variant/20 mt-1">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shadow-xs border border-outline-variant/20 flex-shrink-0">
                          <img
                            src={editingPet.img}
                            alt={editingPet.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-xs font-bold text-on-surface">
                          {editingPet.name}
                        </span>
                      </div>
                      <label className="px-4 py-2 bg-white hover:bg-primary/5 text-primary border border-primary/20 text-xs font-bold rounded-xl cursor-pointer shadow-xs transition-all flex items-center gap-1.5 flex-shrink-0">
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
                              setEditingPet({ ...editingPet, img: optimizedUrl });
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
                </div>
              </div>

              <div className="px-8 md:px-10 py-5 bg-surface/40 border-t border-outline-variant/10 flex items-center justify-end gap-3 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setShowBreedDropdownEdit(false);
                    setEditingPet(null);
                  }}
                  className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-on-surface-variant text-xs font-bold hover:bg-surface-container transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isOptimizing}
                  className="px-6 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 hover:bg-primary-container active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isOptimizing ? "Optimizing..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Register New Pet Modal ────────────────────────────────────────────── */}
      {showAddModal && (
        <div
          id="add-pet-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-on-surface/25 backdrop-blur-sm transition-opacity"
            onClick={() => {
              setShowBreedDropdownNew(false);
              setShowAddModal(false);
            }}
          />
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.18)] z-10 border-none space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-outline-variant/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-xl">pets</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface tracking-tight font-heading">
                    Register Companion
                  </h3>
                  <p className="text-xs font-semibold text-on-surface-variant/60">
                    Create a new clinical identity record
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowBreedDropdownNew(false);
                  setShowAddModal(false);
                }}
                className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors cursor-pointer"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <form onSubmit={handleAddPet} className="space-y-4">
              {/* Pet Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                  Pet Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Charlie"
                  value={newPetName}
                  onChange={(e) => setNewPetName(e.target.value)}
                  className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold"
                  required
                />
              </div>

              {/* Pet Type & Breed Searchable Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                    Pet Type *
                  </label>
                  <select
                    value={newPetType}
                    onChange={(e) => {
                      const newType = e.target.value as PetType;
                      setNewPetType(newType);
                    }}
                    className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                    required
                  >
                    {PET_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 relative" ref={breedContainerRefNew}>
                  <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                    Breed *
                  </label>
                  <input
                    type="text"
                    placeholder="Search or select breed..."
                    value={newPetBreed}
                    onFocus={() => setShowBreedDropdownNew(true)}
                    onChange={(e) => {
                      // Disallow numbers
                      const sanitized = e.target.value.replace(/[0-9]/g, "");
                      setNewPetBreed(sanitized);
                      setShowBreedDropdownNew(true);
                    }}
                    className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold"
                    required
                  />
                  {showBreedDropdownNew && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-outline-variant/30 rounded-xl shadow-xl z-30 max-h-48 overflow-y-auto divide-y divide-outline-variant/10">
                      {getFilteredBreeds(newPetType, newPetBreed).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            setNewPetBreed(b);
                            setShowBreedDropdownNew(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-on-surface hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                        >
                          {b}
                        </button>
                      ))}
                      {getFilteredBreeds(newPetType, newPetBreed).length === 0 && (
                        <div className="px-4 py-2.5 text-xs text-on-surface-variant/60">
                          Custom breed accepted.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Birthdate & Gender/Status Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                    Birthdate *
                  </label>
                  <input
                    type="date"
                    value={newPetBirthdate}
                    onChange={(e) => setNewPetBirthdate(e.target.value)}
                    className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                    Gender &amp; Status *
                  </label>
                  <select
                    value={newPetGenderStatus}
                    onChange={(e) => setNewPetGenderStatus(e.target.value)}
                    className="px-4 py-2.5 bg-surface-container-low/60 border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-bold cursor-pointer"
                    required
                  >
                    {GENDER_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Photo Upload */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-outline font-bold">
                  Companion Photo
                </label>
                <p className="text-[10px] text-on-surface-variant/60 font-medium -mt-1">
                  PNG, JPEG, WebP files are accepted
                </p>
                <div className="flex items-center justify-between p-3 bg-surface-container-low/60 rounded-2xl border border-outline-variant/20 mt-1">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shadow-xs border border-outline-variant/20 flex-shrink-0 flex items-center justify-center text-primary">
                      {newPetImg ? (
                        <img src={newPetImg} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="material-symbols-outlined text-2xl">pets</span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-on-surface">
                      {newPetImg ? "Photo selected" : "No photo selected"}
                    </span>
                  </div>
                  <label className="px-4 py-2 bg-white hover:bg-primary/5 text-primary border border-primary/20 text-xs font-bold rounded-xl cursor-pointer shadow-xs transition-all flex items-center gap-1.5 flex-shrink-0">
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
                          setNewPetImg(optimizedUrl);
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

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowBreedDropdownNew(false);
                    setShowAddModal(false);
                  }}
                  className="px-5 py-2.5 border border-outline-variant/30 text-on-surface-variant text-xs font-bold rounded-xl hover:bg-surface-container transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isOptimizing}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-md shadow-primary/20 hover:bg-primary-container active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isOptimizing ? "Uploading..." : "Register Companion"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
