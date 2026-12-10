import "server-only";

import { existsSync } from "node:fs";
import { join } from "node:path";

export const mediaRoutes = {
  profile: "/images/profile/vannesa-profile.jpg",
  cutout: "/images/profile/vannesa-portrait.webp",
  organizations: {
    hmsi: "/images/organizations/hmsi-unand.webp",
    bem: "/images/organizations/bem-km-fti-unand.webp",
    sre: "/images/organizations/sre.webp",
  },
  projects: {
    webgis: "/images/projects/webgis.webp",
    nlp: "/images/projects/nlp-klasifikasi-isp.webp",
    shoppingList: "/images/projects/shopping-list-app.webp",
    afterMovie: "/images/projects/aftermovie.webp",
    hmsiDesign: "/images/projects/hmsi-visual-design.webp",
    branding: "/images/projects/bakti-fti-2025.webp",
    labCorner: "/images/projects/labcorner-si-unand.webp",
    dashboard: "/images/projects/dashboard-analytics.webp",
    bemDesign: "/images/projects/bem-km-fti-design.webp",
  },
} as const;

export function resolvePublicMedia(route: string): string | null {
  const relativePath = route.replace(/^\//, "");
  const absolutePath = join(process.cwd(), "public", relativePath);

  return existsSync(absolutePath) ? route : null;
}
