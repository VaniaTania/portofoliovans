export type ProjectCategory = "development" | "data" | "creative" | "design";

// Ilustrasi sampul saat gambar proyek belum tersedia (lihat project-cover.tsx).
export type ProjectArt = "nlp" | "shopping" | "social" | "brand" | "lab" | "dashboard" | "media";

export type Project = {
  title: string;
  type: string;
  category: ProjectCategory;
  description: string;
  color: string;
  art?: ProjectArt;
  image: string | null;
  tags: readonly string[];
  detail: string;
  repo?: string;
};
