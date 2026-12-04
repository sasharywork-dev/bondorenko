declare namespace App {
  interface Locals {
    /** Per-page language switcher targets; a missing locale falls back to that locale's home. */
    alternates?: Partial<Record<import('./lib/locale').Locale, string>>;
  }
}
