import type { Metadata } from "next";
import Image from "next/image";
import "../../styles/projectsPage.css";
import { projects } from "../../projects";
import ProjectVideo from "./ProjectVideo";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Interactive software, simulations, graphics, and web projects by Irian Durian.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="projectsPage">
      <header className="archiveHero">
        <div className="chapterLabel">
          <span>IR–002 / Project archive</span>
          <span>Sheet 02 / 04</span>
        </div>
        <h1>Experimental programs</h1>
      </header>
      <nav className="programList" aria-label="Program index">
        {projects.map((p) => (
          <a key={p.index} href={"#ir-" + p.index.slice(-2)}>
            {p.index} / {p.title}
          </a>
        ))}
      </nav>
      {projects.map((p) => (
        <article
          className="program"
          id={"ir-" + p.index.slice(-2)}
          key={p.index}
        >
          <header>
            <span>Program {p.index}</span>
            <h2>{p.title}</h2>
            <span>{p.year}</span>
          </header>
          <div className={p.media ? "programBody" : "programBody programBodyText"}>
            {p.media && (
              <div className="programMedia">
                {p.mediaType === "video" ? (
                  <ProjectVideo
                    src={p.media}
                    muted
                    loop
                    controls
                    playsInline
                    aria-label={p.alt}
                  />
                ) : (
                  <Image src={p.media} alt={p.alt} width={1400} height={880} />
                )}
              </div>
            )}
            <div className="programSpecs">
              <dl>
                <dt>Discipline</dt>
                <dd>{p.type}</dd>
                <dt>System overview</dt>
                <dd>{p.description}</dd>
                <dt>Implementation</dt>
                <dd>{p.stack}</dd>
              </dl>
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer">
                  {p.linkLabel ?? "View source"} ↗
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </main>
  );
}
