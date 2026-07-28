// utils/slugify.ts

/**
 * Converts any string into a clean SEO-friendly slug.
 *
 * Examples:
 * slugify("The History Project")
 * // "the-history-project"
 *
 * slugify("Chhatrapati Shivaji Maharaj")
 * // "chhatrapati-shivaji-maharaj"
 *
 * slugify("भारत का इतिहास")
 * // "भारत-क-इतिहास"
 */

export function slugify(text: string): string {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/&/g, " and ")
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9\u0900-\u097F\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Create slug with optional prefix.
 *
 * Example:
 * createSlug("history", "Maurya Empire")
 * => history/maurya-empire
 */
export function createSlug(
  prefix: string,
  value: string
): string {
  return `${slugify(prefix)}/${slugify(value)}`;
}

/**
 * Remove slug formatting.
 *
 * Example:
 * "the-history-project"
 * =>
 * "The History Project"
 */
export function unslugify(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
    )
    .join(" ");
}

/**
 * Check whether a slug is valid.
 */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

/**
 * Generate a unique slug.
 *
 * Example:
 * generateUniqueSlug("History", ["history","history-1"])
 * =>
 * history-2
 */
export function generateUniqueSlug(
  title: string,
  existingSlugs: string[]
): string {
  const baseSlug = slugify(title);

  if (!existingSlugs.includes(baseSlug)) {
    return baseSlug;
  }

  let counter = 1;
  let newSlug = `${baseSlug}-${counter}`;

  while (existingSlugs.includes(newSlug)) {
    counter++;
    newSlug = `${baseSlug}-${counter}`;
  }

  return newSlug;
}

/**
 * Convert file name into slug.
 *
 * Example:
 * "Ashoka Documentary.mp4"
 * =>
 * ashoka-documentary
 */
export function fileNameToSlug(fileName: string): string {
  const withoutExtension = fileName.replace(/\.[^/.]+$/, "");

  return slugify(withoutExtension);
}

export default slugify;