/**
 * utils/formatDate.ts
 * --------------------------------------------
 * Date formatting utilities for The History Project
 * Next.js + React + TypeScript
 */

/**
 * Formats a date into a localized string.
 *
 * Example:
 * formatDate("2026-07-28")
 * => July 28, 2026
 */
export function formatDate(
  date: string | Date,
  locale: string = "en-IN"
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsedDate);
}

/**
 * Formats a date with weekday.
 *
 * Example:
 * Tuesday, July 28, 2026
 */
export function formatDateWithWeekday(
  date: string | Date,
  locale: string = "en-IN"
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsedDate);
}

/**
 * Formats only month and year.
 *
 * Example:
 * July 2026
 */
export function formatMonthYear(
  date: string | Date,
  locale: string = "en-IN"
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

/**
 * Formats time.
 *
 * Example:
 * 07:30 PM
 */
export function formatTime(
  date: string | Date,
  locale: string = "en-IN"
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Time";
  }

  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(parsedDate);
}

/**
 * Returns relative time.
 *
 * Examples:
 * Today
 * Yesterday
 * 5 days ago
 * 2 months ago
 */
export function timeAgo(date: string | Date): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  const now = new Date();

  const seconds = Math.floor((now.getTime() - parsedDate.getTime()) / 1000);

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  if (seconds < 60) {
    return "Just now";
  }

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);

    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }

  return "Just now";
}

/**
 * Checks whether a date is today.
 */
export function isToday(date: string | Date): boolean {
  const parsedDate = date instanceof Date ? date : new Date(date);

  const today = new Date();

  return (
    parsedDate.getDate() === today.getDate() &&
    parsedDate.getMonth() === today.getMonth() &&
    parsedDate.getFullYear() === today.getFullYear()
  );
}

/**
 * Checks whether a date is in the future.
 */
export function isFutureDate(date: string | Date): boolean {
  const parsedDate = date instanceof Date ? date : new Date(date);

  return parsedDate.getTime() > Date.now();
}

/**
 * Formats a date for HTML input.
 *
 * Example:
 * 2026-07-28
 */
export function formatInputDate(date: string | Date): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "";
  }

  return parsedDate.toISOString().split("T")[0];
}

/**
 * Default export
 */
export default formatDate;