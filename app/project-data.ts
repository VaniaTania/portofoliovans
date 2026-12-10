import "server-only";

import { mediaRoutes, resolvePublicMedia } from "./portfolio-media";
import type { Locale, Localized } from "./i18n";
import type { Project } from "./project-types";

type ProjectDefinition = Omit<Project, "title" | "image" | "description" | "detail"> & {
  title: string | Localized;
  description: Localized;
  detail: Localized;
  imageRoute: string;
};

const projectDefinitions: readonly ProjectDefinition[] = [
  {
    title: "KKN WebGIS Sijunjung",
    type: "Web Development",
    category: "development",
    description: {
      id: "WebGIS pemetaan rumah adat dan fasilitas di Kabupaten Sijunjung.",
      en: "A WebGIS mapping traditional houses and facilities in Sijunjung Regency.",
    },
    color: "lavender",
    imageRoute: mediaRoutes.projects.webgis,
    tags: ["Laravel", "PHP", "MySQL"],
    detail: {
      id: "Berfokus pada penyajian data lokasi yang mudah dibaca dan membantu dokumentasi potensi nagari.",
      en: "Focused on presenting location data that is easy to read and helps document the village's potential.",
    },
  },
  {
    title: {
      id: "AI NLP · Klasifikasi Kendala ISP",
      en: "AI NLP · ISP Issue Classification",
    },
    type: "AI / Data",
    category: "data",
    description: {
      id: "Sistem klasifikasi laporan pelanggan ISP menggunakan pendekatan NLP.",
      en: "A system that classifies ISP customer reports using NLP.",
    },
    color: "blue",
    art: "nlp",
    imageRoute: mediaRoutes.projects.nlp,
    tags: ["Python", "NLP", "IndoBERT"],
    detail: {
      id: "Mengubah laporan berbentuk teks menjadi kategori kendala yang lebih mudah dianalisis dan ditindaklanjuti.",
      en: "Turns written reports into issue categories that are easier to analyze and act on.",
    },
  },
  {
    title: "Shopping List App",
    type: "Mobile App",
    category: "development",
    description: {
      id: "Aplikasi belanja yang sederhana, bersih, dan nyaman digunakan.",
      en: "A simple, clean, and comfortable shopping app.",
    },
    color: "peach",
    art: "shopping",
    imageRoute: mediaRoutes.projects.shoppingList,
    repo: "https://github.com/VaniaTania/ShoppingList",
    tags: ["Kotlin", "Compose", "Android"],
    detail: {
      id: "Dirancang untuk membantu pengguna menyusun, menandai, dan mengelola kebutuhan belanja sehari-hari.",
      en: "Designed to help people list, check off, and manage their everyday shopping.",
    },
  },
  {
    title: "KKN Sijunjung After Movie",
    type: "Creative Media",
    category: "creative",
    description: {
      id: "Video dokumentasi kegiatan dan cerita KKN di Nagari Sijunjung.",
      en: "A video documenting the community service program and its stories in Nagari Sijunjung.",
    },
    color: "blue",
    imageRoute: mediaRoutes.projects.afterMovie,
    tags: ["Editing", "Storytelling", "Video"],
    detail: {
      id: "Merangkum pengalaman, masyarakat, dan suasana nagari menjadi cerita visual yang hangat.",
      en: "Brings the experience, the people, and the atmosphere of the village together in a warm visual story.",
    },
  },
  {
    title: "HMSI Visual Design & Content",
    type: "Organization Design",
    category: "design",
    description: {
      id: "Desain konten, identitas visual, dan materi komunikasi untuk HMSI UNAND.",
      en: "Content design, visual identity, and communication materials for HMSI UNAND.",
    },
    color: "aqua",
    art: "social",
    imageRoute: mediaRoutes.projects.hmsiDesign,
    tags: ["Visual Design", "Content", "Brand Consistency"],
    detail: {
      id: "Mengembangkan materi publikasi dan konten organisasi yang konsisten, informatif, serta mudah dikenali oleh mahasiswa.",
      en: "Developed publications and content that are consistent, informative, and easy for students to recognize.",
    },
  },
  {
    title: "BAKTI FTI 2025",
    type: "Branding",
    category: "design",
    description: {
      id: "Branding, desain, dan kampanye media sosial untuk BAKTI FTI 2025.",
      en: "Branding, design, and a social media campaign for BAKTI FTI 2025.",
    },
    color: "sand",
    art: "brand",
    imageRoute: mediaRoutes.projects.branding,
    tags: ["Branding", "Design", "Campaign"],
    detail: {
      id: "Membangun bahasa visual yang konsisten untuk kebutuhan informasi dan publikasi acara.",
      en: "Built a consistent visual language for the event's information and publications.",
    },
  },
  {
    title: "LabCorner SI UNAND",
    type: "Information System",
    category: "development",
    description: {
      id: "Sistem informasi laboratorium dan kelompok keilmuan SI UNAND.",
      en: "An information system for the laboratories and research groups of SI UNAND.",
    },
    color: "green",
    art: "lab",
    imageRoute: mediaRoutes.projects.labCorner,
    tags: ["Web", "Information System", "UI/UX"],
    detail: {
      id: "Menyatukan informasi laboratorium, kelompok keilmuan, fokus riset, dan aktivitas akademik dalam satu ruang digital yang mudah dijelajahi.",
      en: "Brings laboratories, research groups, research focuses, and academic activities into one digital space that is easy to explore.",
    },
  },
  {
    title: "Dashboard Monitoring & Analytics",
    type: "Data Dashboard",
    category: "data",
    description: {
      id: "Dashboard untuk memantau data, tren, dan ringkasan metrik utama.",
      en: "A dashboard for monitoring data, trends, and key metrics.",
    },
    color: "blue",
    art: "dashboard",
    imageRoute: mediaRoutes.projects.dashboard,
    tags: ["Dashboard", "Data Visualization", "Analytics"],
    detail: {
      id: "Menyederhanakan data menjadi tampilan visual yang ringkas agar pengguna dapat memahami kondisi, perubahan, dan insight penting dengan cepat.",
      en: "Simplifies data into a concise visual view so people can quickly understand conditions, changes, and key insights.",
    },
  },
  {
    title: "BEM KM FTI UNAND · Media Design",
    type: "Organization Design",
    category: "design",
    description: {
      id: "Materi desain dan komunikasi digital untuk kebutuhan BEM KM FTI UNAND.",
      en: "Design and digital communication materials for BEM KM FTI UNAND.",
    },
    color: "peach",
    art: "media",
    imageRoute: mediaRoutes.projects.bemDesign,
    tags: ["Social Media", "Publication", "Visual Design"],
    detail: {
      id: "Mendukung komunikasi organisasi melalui desain publikasi, pengemasan informasi, dan visual media sosial yang konsisten.",
      en: "Supports the organization's communication through publication design, information packaging, and consistent social media visuals.",
    },
  },
];

function resolveProject(definition: ProjectDefinition, locale: Locale): Project {
  return {
    title:
      typeof definition.title === "string" ? definition.title : definition.title[locale],
    type: definition.type,
    category: definition.category,
    description: definition.description[locale],
    color: definition.color,
    art: definition.art,
    image: resolvePublicMedia(definition.imageRoute),
    tags: definition.tags,
    detail: definition.detail[locale],
    repo: definition.repo,
  };
}

export function getAllProjects(locale: Locale): Project[] {
  return projectDefinitions.map((project) => resolveProject(project, locale));
}
