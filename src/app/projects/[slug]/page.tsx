import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STUDIO_CONFIG } from "@/config/studio";
import { getNextProject, getProjectBySlug, PROJECTS } from "@/data/projects";
import { ProjectMonographView } from "@/components/ProjectMonographView";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Monograph Not Found — ${STUDIO_CONFIG.name}`,
    };
  }

  return {
    title: project.title,
    description: `${project.title} in ${project.location} (${project.scaleSqFt} SQ.FT). ${project.shortNote}`,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <ProjectMonographView
      project={project}
      nextProject={nextProject}
      totalProjects={PROJECTS.length}
    />
  );
}
