/**
 * Brand colors for technology badges.
 * Colors use the official brand color with reduced opacity for backgrounds,
 * and full opacity for text to ensure readability.
 */
export const techColors: Record<string, { bg: string; text: string }> = {
  // Frameworks & Libraries
  ReactJS: { bg: "rgba(97, 218, 251, 0.15)", text: "#61DAFB" },
  React: { bg: "rgba(97, 218, 251, 0.15)", text: "#61DAFB" },
  "React 19": { bg: "rgba(97, 218, 251, 0.15)", text: "#61DAFB" },
  "Next.js": { bg: "rgba(0, 0, 0, 0.15)", text: "#000000" },
  Vite: { bg: "rgba(100, 108, 255, 0.15)", text: "#646CFF" },

  // Languages
  TypeScript: { bg: "rgba(49, 120, 198, 0.15)", text: "#3178C6" },

  // State & Forms
  Zustand: { bg: "rgba(255, 107, 53, 0.15)", text: "#FF6B35" },
  Zod: { bg: "rgba(48, 104, 183, 0.15)", text: "#3068B7" },
  "React Hook Form": { bg: "rgba(236, 89, 144, 0.15)", text: "#EC5990" },
  "TanStack Query": { bg: "rgba(255, 65, 84, 0.15)", text: "#FF4154" },
  "React Toastify": { bg: "rgba(255, 90, 95, 0.15)", text: "#FF5A5F" },

  // Styling
  TailwindCSS: { bg: "rgba(6, 182, 212, 0.15)", text: "#06B6D4" },
  "TailwindCSS 4": { bg: "rgba(6, 182, 212, 0.15)", text: "#06B6D4" },

  // Backend & DB
  Supabase: { bg: "rgba(62, 207, 142, 0.15)", text: "#3ECF8E" },
  PostgreSQL: { bg: "rgba(65, 105, 225, 0.15)", text: "#4169E1" },
  Firebase: { bg: "rgba(255, 196, 0, 0.15)", text: "#FFCA28" },

  // Tools & Others
  Vitest: { bg: "rgba(114, 156, 26, 0.15)", text: "#729B1A" },
  API: { bg: "rgba(255, 107, 107, 0.15)", text: "#FF6B6B" },
  PDF: { bg: "rgba(255, 0, 0, 0.15)", text: "#FF0000" },
  "React Router DOM": { bg: "rgba(255, 97, 97, 0.15)", text: "#FF6161" },
  Netlify: { bg: "rgba(0, 199, 183, 0.15)", text: "#00C7B7" },
  Genkit: { bg: "rgba(139, 92, 246, 0.15)", text: "#8B5CF6" },
  Framer: { bg: "rgba(255, 0, 89, 0.15)", text: "#FF0059" },
  Resend: { bg: "rgba(0, 0, 0, 0.15)", text: "#000000" },
};
