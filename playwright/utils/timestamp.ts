/**
 * Shared helpers for screenshot capture.
 * Generated timestamp folders are gitignored; this file is committed.
 */

/** Format a date as a filesystem-safe run id, e.g. "10-41PM - 12Dec2026". */
export function formatRunId(date: Date = new Date()): string {
  let hours = date.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const hh = String(hours).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();

  // Colons are not allowed in macOS filenames, so use a hyphen.
  return `${hh}-${mm}${ampm} - ${day}${month}${year}`;
}

/** Build the absolute output directory for a group + run. */
export function runDir(group: string, date: Date = new Date()): string {
  return `${group}/${formatRunId(date)}`;
}