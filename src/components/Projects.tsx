import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article>
      {project.thumbnail && (
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          width={project.thumbnail.width}
          height={project.thumbnail.height}
          style={{ width: "100%", height: "auto" }}
        />
      )}

      <p>{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <Link href={`/projects/${project.slug}`}>View Project</Link>
    </article>
  );
}

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);

  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects">
      <h2>Featured Projects</h2>

      <div>
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <h2>Additional Projects</h2>

      <div>
        {otherProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
