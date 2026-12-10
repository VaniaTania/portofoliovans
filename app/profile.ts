import type { Dictionary } from "./dictionaries";
import { mediaRoutes } from "./portfolio-media";

// Dipakai bersama oleh beranda dan data terstruktur untuk mesin pencari.
export const skills = {
  development: ["Python", "JavaScript", "PHP", "Kotlin"],
  data: ["Laravel", "React", "MySQL", "NLP"],
  design: ["Figma", "Canva", "Video Editing", "Content Strategy"],
} as const;

export function getExperiences(t: Dictionary) {
  const { hmsi, bem, sre } = mediaRoutes.organizations;

  return [
    { period: "2024", organization: "HMSI UNAND", role: t.experience.hmsi, logo: hmsi },
    { period: "2024", organization: "BEM KM FTI UNAND", role: t.experience.bem, logo: bem },
    {
      period: "2025",
      organization: "SRE (Society of Renewable Energy) Sijunjung",
      role: t.experience.sre,
      logo: sre,
    },
  ] as const;
}
