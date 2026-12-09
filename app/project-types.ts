export type Project = {
  title: string;
  type: string;
  category: string;
  description: string;
  color: string;
  visual: string;
  image: string | null;
  tags: readonly string[];
  detail: string;
};
