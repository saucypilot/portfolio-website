import type { Metadata } from "next";
import Image from "next/image";
import "../../styles/projectsPage.css";
import { projects } from "../../projects";
import ProjectVideo from "./ProjectVideo";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies by Irian Durian: the problems, implementations, and results behind web applications, simulations, and interactive systems.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="projectsPage">
      <header className="archiveHero">
        <div className="chapterLabel">
          <span>IR–002 / Engineering case studies</span>
          <span>Sheet 02 / 04</span>
        </div>
        <h1>Systems, built and explored.</h1>
        <p className="projectsIntro">
          From university tools to orbital simulations. A closer look at the
          problem, implementation, and result behind each project.
        </p>
      </header>
      <nav className="programList" aria-label="Program index">
        {projects.map((p) => (
          <a key={p.index} href={"#ir-" + p.index.slice(-2)}>
            <span className="programIndex">{p.index}</span>
            <span>{p.title}</span>
            <span aria-hidden="true">↘</span>
          </a>
        ))}
      </nav>
      {projects.map((p) => (
        <article
          className="program"
          id={"ir-" + p.index.slice(-2)}
          key={p.index}
          aria-labelledby={"project-title-" + p.index.slice(-2)}
        >
          <header>
            <span className="programNumber">Case {p.index}</span>
            <h2 id={"project-title-" + p.index.slice(-2)}>{p.title}</h2>
            <span className="programYear">{p.year}</span>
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
              <dl className="programMetadata">
                <div>
                  <dt>Discipline</dt>
                  <dd>{p.type}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{p.stack}</dd>
                </div>
              </dl>
              <div className="programNarrative">
                <section>
                  <h3>01 / Problem</h3>
                  <p>{p.problem}</p>
                </section>
                <section>
                  <h3>02 / Implementation</h3>
                  <p>{p.implementation}</p>
                </section>
                <section>
                  <h3>03 / Result</h3>
                  <p>{p.result}</p>
                </section>
              </div>
              {p.href && (
                <a className="programLink" href={p.href} target="_blank" rel="noreferrer">
                  {p.linkLabel ?? "View source"} <span aria-hidden="true">↗</span>
                  <span className="programLinkContext"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </main>
  );
}
