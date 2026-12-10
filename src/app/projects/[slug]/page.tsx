import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import type { Metadata } from "next";
import ProjectGallery from "@/components/ProjectGallery";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <Link href="/#projects">← Back to Projects</Link>

      <section>
        <p>{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </section>

      {project.overview && (
        <section>
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>
      )}

      {project.challenge && (
        <section>
          <h2>The Challenge</h2>
          <p>{project.challenge}</p>
        </section>
      )}

      {project.role && (
        <section>
          <h2>My Role</h2>
          <p>{project.role}</p>
        </section>
      )}

      {project.technologies && (
        <section>
          <h2>Technologies Used</h2>
          <ul>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
      )}

      {project.features && (
        <section>
          <h2>Key Features</h2>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

      {project.outcome && (
        <section>
          <h2>Results & Impact</h2>
          <p>{project.outcome}</p>
        </section>
      )}

      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          View Live Project
        </a>
      )}

      {project.images && <ProjectGallery images={project.images} />}

      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          View Source Code
        </a>
      )}
    </main>
  );
}
