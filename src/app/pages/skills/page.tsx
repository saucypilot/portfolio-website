import type { Metadata } from "next";
import Link from "next/link";
import "../../styles/skillsPage.css";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Creative development, graphics, simulation, and product engineering capabilities.",
};

const capabilities = [
  {
    index: "04.01",
    title: "Software Platforms",
    description:
      "Web applications and data systems shaped around operational workflows, access controls, and clear interfaces.",
    tools: "TypeScript / React / Next.js / Node.js / PostgreSQL",
  },
  {
    index: "04.02",
    title: "Graphics + Simulation",
    description:
      "Real-time visual systems, physical experiments, procedural scenes, and performance-minded rendering.",
    tools: "C++ / WebGL / OpenGL / SDL2 / GLSL / Blender",
  },
  {
    index: "04.03",
    title: "Drone + Cloud Systems",
    description:
      "Fleet tools, data integrations, and exploratory computer vision for unmanned aircraft operations.",
    tools: "REST APIs / Azure / Snowflake / Docker / Kubernetes",
  },
  {
    index: "04.04",
    title: "Computer Vision + AI Research",
    description:
      "Vision systems and retrieval-based AI research for driver awareness and manufacturing diagnosis.",
    tools: "Python / OpenCV / MediaPipe / RAG / Knowledge Graphs",
  },
];

const workingSet = [
  [
    "Languages",
    "C++ / C / Python / JavaScript / TypeScript / Java / C# / SQL / GLSL",
  ],
  ["Platforms", "Web / Android / Linux / Azure / Snowflake"],
  [
    "Workflow",
    "Git / GitLab / CI/CD / Docker / Kubernetes / PostgreSQL / Firebase",
  ],
  ["Currently exploring", "UAS systems / Manufacturing AI / Graphics"],
];

export default function SkillsPage() {
  return (
    <main id="main-content" className="skillsPage">
      <header className="skillsHero">
        <div className="skillsLabel chapterLabel">
          <span>
            <b>IR–004</b> / Systems
          </span>
          <span>Sheet 04 / 04</span>
        </div>
        <h1>Technical competencies</h1>
        <p>
          A focused working set for building visual, interactive, and
          technically ambitious software.
        </p>
      </header>

      <section className="capabilityList" aria-label="Core capabilities">
        {capabilities.map((capability) => (
          <article className="capabilityRow" key={capability.title} data-reveal>
            <span>{capability.index}</span>
            <h2>{capability.title}</h2>
            <div>
              <p>{capability.description}</p>
              <small>Working set</small>
              <p className="capabilityTools">{capability.tools}</p>
            </div>
          </article>
        ))}
      </section>

      <section
        className="workingSet"
        aria-labelledby="working-set-title"
        data-reveal
      >
        <div>
          <span>04.05 / Extended set</span>
          <h2 id="working-set-title">Extended working set</h2>
        </div>
        <dl>
          {workingSet.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="skillsCta" data-reveal>
        <p>See how these capabilities turn into finished work.</p>
        <Link href="/pages/projects">
          Explore selected projects <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
