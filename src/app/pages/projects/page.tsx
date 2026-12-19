import type { Metadata } from "next";
import Image from "next/image";
import "../../styles/projectsPage.css";
import { projects } from "../../projects";
import ProjectVideo from "./ProjectVideo";

export const metadata: Metadata = {
  title: "Projects",
  description: "Interactive software, simulations, graphics, and web projects by Irian Durian.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="projectsPage">
      <header className="archiveHero">
        <div className="archiveKicker chapterLabel">
          <span><b>02.00</b> / Project archive</span>
          <span>2024—2026</span>
        </div>
        <h1>Selected<br />Projects.</h1>
        <div className="archiveIntro">
          <p>
            Experiments and products spanning interactive graphics, creative development,
            computer vision, physical systems, and the web.
          </p>
          <span>{projects.length.toString().padStart(2, "0")} projects / Scroll to explore</span>
        </div>
      </header>

      <section className="projectIndex" aria-label="Project archive">
        {projects.map((project) => (
          <article className="archiveProject" key={project.title} data-reveal>
            <div className="archiveProjectMeta">
              <span className="projectNumber">{project.index}</span>
              <div>
                <span>Type</span>
                <p>{project.type}</p>
              </div>
              <div>
                <span>Stack</span>
                <p>{project.stack}</p>
              </div>
              <div>
                <span>Year</span>
                <p>{project.year}</p>
              </div>
            </div>

            <a
              className="archiveMedia"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}`}
              data-tilt
            >
              {project.mediaType === "video" ? (
                <ProjectVideo
                  src={project.media}
                  aria-label={project.alt}
                  loop
                  autoPlay
                  playsInline
                  muted
                  width={1400}
                  height={880}
                />
              ) : (
                <Image src={project.media} alt={project.alt} width={1400} height={880} />
              )}
            </a>

            <div className="archiveProjectCopy">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <a href={project.href} target="_blank" rel="noreferrer">
                {project.linkLabel ?? "View source"} <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
