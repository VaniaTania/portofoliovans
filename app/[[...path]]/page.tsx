import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "../home-page";
import { resolveRoute, routes } from "../i18n";
import ProjectsPage from "../projects-page";
import { pageMetadata } from "../seo";
import StructuredData from "../structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map(({ segments }) => ({ path: [...segments] }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[[...path]]">): Promise<Metadata> {
  const route = resolveRoute((await params).path);
  if (!route) notFound();

  return pageMetadata(route.locale, route.path);
}

export default async function Page({ params }: PageProps<"/[[...path]]">) {
  const route = resolveRoute((await params).path);
  if (!route) notFound();

  return (
    <>
      <StructuredData locale={route.locale} path={route.path} />
      {route.path === "/projects" ? (
        <ProjectsPage lang={route.locale} />
      ) : (
        <HomePage lang={route.locale} />
      )}
    </>
  );
}
