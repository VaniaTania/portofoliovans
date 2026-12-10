import "server-only";

import { getDictionary } from "./dictionaries";
import { defaultLocale, type Locale, type Path } from "./i18n";
import { mediaRoutes } from "./portfolio-media";
import { getExperiences, skills } from "./profile";
import { getAllProjects } from "./project-data";
import { absoluteUrl, siteUrl } from "./seo";
import { site } from "./site";

const rootUrl = absoluteUrl(defaultLocale, "");
const personId = `${rootUrl}#person`;
const websiteId = `${rootUrl}#website`;

function person(locale: Locale) {
  const t = getDictionary(locale);

  return {
    "@type": "Person",
    "@id": personId,
    name: "Vannesa Tania",
    url: rootUrl,
    image: new URL(mediaRoutes.profile, siteUrl).href,
    description: t.hero.intro,
    jobTitle: t.meta.jobTitle,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Andalas",
      sameAs: "https://www.unand.ac.id",
    },
    homeLocation: { "@type": "Place", name: "Padang, Indonesia" },
    knowsAbout: ["Web Development", "UI/UX Design", ...Object.values(skills).flat()],
    memberOf: getExperiences(t).map(({ organization, role }) => ({
      "@type": "OrganizationRole",
      roleName: role,
      memberOf: { "@type": "Organization", name: organization },
    })),
    sameAs: [site.linkedin, site.github],
  };
}

function page(locale: Locale, path: Path) {
  const { meta } = getDictionary(locale);
  const url = absoluteUrl(locale, path);
  const base = {
    "@id": `${url}#webpage`,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
  };

  if (path === "") {
    return {
      ...base,
      "@type": "ProfilePage",
      name: meta.title,
      description: meta.description,
      mainEntity: { "@id": personId },
    };
  }

  return {
    ...base,
    "@type": "CollectionPage",
    name: meta.projectsTitle,
    description: meta.projectsDescription,
    about: { "@id": personId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: getAllProjects(locale).map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: `${project.description} ${project.detail}`,
          genre: project.type,
          keywords: project.tags.join(", "),
          creator: { "@id": personId },
          ...(project.image && { image: new URL(project.image, siteUrl).href }),
          ...(project.repo && { url: project.repo }),
        },
      })),
    },
  };
}

// Keterangan untuk mesin pencari dan AI. Tidak terlihat oleh pengunjung.
export default function StructuredData({ locale, path }: { locale: Locale; path: Path }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: rootUrl,
        name: "Vannesa Tania",
        inLanguage: ["en", "id"],
        publisher: { "@id": personId },
      },
      person(locale),
      page(locale, path),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
