# VetFlow Project Standards & Guidelines

This document outlines the project directory naming architecture, Next.js page module routing conventions, and SEO best practices to ensure consistency, accessibility, and high search performance.

---

## 1. Directory & Routing Architecture

To maintain clear domain separation between employee tasks, client actions, and marketing pages, use the following routing structure in `vetflow_ui`:

| Route Path | Module Owner | Purpose / Description |
| :--- | :--- | :--- |
| `/` | Public / Marketing | Main marketing overview page, pricing options, and core features dashboard. |
| `/dashboard` | Client / Pet Owner | Booking history ledger, appointment filters, and action list. |
| `/booking` | Client / Pet Owner | The 3-step appointment intake scheduling wizard. |
| `/staff` | Staff / Doctors | Staff authentication login panel. |
| `/staff/dashboard` | Staff / Doctors | Daily schedule timeline cockpit, patient registry cards, and search filters. |

> [!NOTE]
> We group client routes inside `(client)` (e.g. `/booking`, `/dashboard`), public routes inside `(public)` (e.g. `/`), and staff routes inside `staff` (e.g. `/staff`, `/staff/dashboard`) to keep URLs clean and domain-separated.

---

## 2. Next.js SEO Guidelines

Every Next.js page under `src/app/` must enforce proper search engine optimization rules. Ensure the following elements are present in all page modules:

### A. Document Metadata
Always export a static or dynamic `metadata` object from the page or layout files.
```tsx
export const metadata = {
  title: "Book Appointment | VetFlow Client Portal",
  description: "Schedule clinical visits, preventative wellness care, and dental cleaning for your pet through the VetFlow intake portal.",
};
```

### B. Heading Hierarchy
* Maintain a single `<h1>` tag per page for the main page header.
* Nest sections logically using `<h2>` for subheadings, `<h3>` for step cards, and `<h4>` for card titles.

### C. Semantic HTML5 Tags
Avoid nested `<div>` soup. Use semantic wrappers:
* `<header>` for top nav bars.
* `<aside>` for collapsible sidebar panels.
* `<main>` for primary page contents.
* `<section>` for logical wizards/steps.
* `<footer>` for copyright and legal terms.

### D. Descriptive Accessibility & Unique IDs
* All interactive items (inputs, buttons) must have unique, descriptive `id` properties (e.g. `id="pet-search-input"`, `id="confirm-booking-btn"`).
* Interactive elements should contain clear accessibility labels (e.g. `aria-label="Toggle Navigation Sidebar"`).

---

## 3. UI Design Standards
* **Color Palette:** Use the signature VetFlow solid primary teal (`#005c55`), soft surface (`#f7f9fb`), and charcoal slate (`#191c1e`).
* **Animations:** Keep interactions smooth and stable. Avoid distracting animations (such as flashing/pulsing) on primary informational sections.
