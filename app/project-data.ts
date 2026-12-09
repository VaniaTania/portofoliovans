import "server-only";

import { mediaRoutes, resolvePublicMedia } from "./portfolio-media";
import type { Project } from "./project-types";

type ProjectDefinition = Omit<Project, "image"> & {
  imageRoute: string;
  featured: boolean;
};

const projectDefinitions: readonly ProjectDefinition[] = [
  {
    title: "KKN WebGIS Sijunjung",
    type: "Web Development",
    category: "Development",
    description: "WebGIS pemetaan rumah adat dan fasilitas di Kabupaten Sijunjung.",
    color: "lavender",
    visual: "MAP / SIJUNJUNG",
    imageRoute: mediaRoutes.projects.webgis,
    tags: ["Laravel", "PHP", "MySQL"],
    detail:
      "Berfokus pada penyajian data lokasi yang mudah dibaca dan membantu dokumentasi potensi nagari.",
    featured: true,
  },
  {
    title: "AI NLP · Klasifikasi Kendala ISP",
    type: "AI / Data",
    category: "AI / Data",
    description: "Sistem klasifikasi laporan pelanggan ISP menggunakan pendekatan NLP.",
    color: "blue",
    visual: "NLP / DATA",
    imageRoute: mediaRoutes.projects.nlp,
    tags: ["Python", "NLP", "IndoBERT"],
    detail:
      "Mengubah laporan berbentuk teks menjadi kategori kendala yang lebih mudah dianalisis dan ditindaklanjuti.",
    featured: true,
  },
  {
    title: "Shopping List App",
    type: "Mobile App",
    category: "Development",
    description: "Aplikasi belanja yang sederhana, bersih, dan nyaman digunakan.",
    color: "peach",
    visual: "MOBILE / LIST",
    imageRoute: mediaRoutes.projects.shoppingList,
    tags: ["Kotlin", "Compose", "Android"],
    detail:
      "Dirancang untuk membantu pengguna menyusun, menandai, dan mengelola kebutuhan belanja sehari-hari.",
    featured: true,
  },
  {
    title: "KKN Sijunjung After Movie",
    type: "Creative Media",
    category: "Creative",
    description: "Video dokumentasi kegiatan dan cerita KKN di Nagari Sijunjung.",
    color: "green",
    visual: "FILM / STORY",
    imageRoute: mediaRoutes.projects.afterMovie,
    tags: ["Editing", "Storytelling", "Video"],
    detail:
      "Merangkum pengalaman, masyarakat, dan suasana nagari menjadi cerita visual yang hangat.",
    featured: true,
  },
  {
    title: "HMSI Visual Design & Content",
    type: "Organization Design",
    category: "Design",
    description: "Desain konten, identitas visual, dan materi komunikasi untuk HMSI UNAND.",
    color: "aqua",
    visual: "HMSI / MEDIA",
    imageRoute: mediaRoutes.projects.hmsiDesign,
    tags: ["Visual Design", "Content", "Brand Consistency"],
    detail:
      "Mengembangkan materi publikasi dan konten organisasi yang konsisten, informatif, serta mudah dikenali oleh mahasiswa.",
    featured: true,
  },
  {
    title: "BAKTI FTI 2025",
    type: "Branding",
    category: "Design",
    description: "Branding, desain, dan kampanye media sosial untuk BAKTI FTI 2025.",
    color: "sand",
    visual: "BRAND / FTI",
    imageRoute: mediaRoutes.projects.branding,
    tags: ["Branding", "Design", "Campaign"],
    detail:
      "Membangun bahasa visual yang konsisten untuk kebutuhan informasi dan publikasi acara.",
    featured: true,
  },
  {
    title: "LabCorner SI UNAND",
    type: "Information System",
    category: "Development",
    description: "Sistem informasi laboratorium dan kelompok keilmuan SI UNAND.",
    color: "green",
    visual: "LAB / KNOWLEDGE",
    imageRoute: mediaRoutes.projects.labCorner,
    tags: ["Web", "Information System", "UI/UX"],
    detail:
      "Menyatukan informasi laboratorium, kelompok keilmuan, fokus riset, dan aktivitas akademik dalam satu ruang digital yang mudah dijelajahi.",
    featured: false,
  },
  {
    title: "Dashboard Monitoring & Analytics",
    type: "Data Dashboard",
    category: "AI / Data",
    description: "Dashboard untuk memantau data, tren, dan ringkasan metrik utama.",
    color: "blue",
    visual: "DASHBOARD / DATA",
    imageRoute: mediaRoutes.projects.dashboard,
    tags: ["Dashboard", "Data Visualization", "Analytics"],
    detail:
      "Menyederhanakan data menjadi tampilan visual yang ringkas agar pengguna dapat memahami kondisi, perubahan, dan insight penting dengan cepat.",
    featured: false,
  },
  {
    title: "BEM KM FTI UNAND · Media Design",
    type: "Organization Design",
    category: "Design",
    description: "Materi desain dan komunikasi digital untuk kebutuhan BEM KM FTI UNAND.",
    color: "peach",
    visual: "BEM / MEDIA",
    imageRoute: mediaRoutes.projects.bemDesign,
    tags: ["Social Media", "Publication", "Visual Design"],
    detail:
      "Mendukung komunikasi organisasi melalui desain publikasi, pengemasan informasi, dan visual media sosial yang konsisten.",
    featured: false,
  },
];

function resolveProject(definition: ProjectDefinition): Project {
  return {
    title: definition.title,
    type: definition.type,
    category: definition.category,
    description: definition.description,
    color: definition.color,
    visual: definition.visual,
    image: resolvePublicMedia(definition.imageRoute),
    tags: definition.tags,
    detail: definition.detail,
  };
}

export function getAllProjects(): Project[] {
  return projectDefinitions.map(resolveProject);
}

export function getFeaturedProjects(): Project[] {
  return projectDefinitions.filter((project) => project.featured).map(resolveProject);
}
