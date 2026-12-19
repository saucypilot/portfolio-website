import type { Metadata } from "next";
import Link from "next/link";
import "../../styles/aboutMePage.css";
import InterestsShowcaseClient from "./InterestsShowcaseClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, experience, and creative engineering approach behind Irian Durian's work.",
};

const experience = [
  {
    period: "Sep 2026 — Present",
    role: "Software and Drone Engineering Intern",
    organization: "DFW International Airport",
    summary:
      "Building a UAS operations portal for fleet visibility and shared drone workflows. My work covers data models, API design, cloud integration, and computer vision research for aerial inspection.",
    detail: "Drone operations / Enterprise software",
  },
  {
    period: "Sep 2026 — Present",
    role: "Undergraduate Researcher — AI & Manufacturing",
    organization: "University of Texas at Arlington",
    summary:
      "Researching a human-guided AI system for diagnosing defects in wire arc additive manufacturing, combining retrieval, knowledge graphs, and operator feedback.",
    detail: "Manufacturing / AI research",
  },
  {
    period: "May 2026 — Sep 2026",
    role: "AI Operations and DevOps Engineering Intern",
    organization: "Lockheed Martin",
    summary:
      "Helped turn employee feedback into actionable engineering issues through GitLab integrations, supported deployment workflows, and taught AI development concepts across technical teams.",
    detail: "Developer operations / AI enablement",
  },
  {
    period: "Jan 2024 — Dec 2024",
    role: "Tech Lead Developer",
    organization: "HackUTA / ACM",
    summary:
      "Led a six-person team in rebuilding a hackathon platform that handled applications, participant tracking, and barcode-based check-in.",
    detail: "Next.js / MongoDB / Authentication",
  },
  {
    period: "Jan 2023 — Sep 2026",
    role: "Game Development Instructor",
    organization: "Code Ninjas",
    summary:
      "Taught programming, robotics, and game development to more than 100 students while debugging classroom software and robotics projects.",
    detail: "Technical education / Unity / C#",
  },
];
export default function AboutPage() {
  return (
    <main id="main-content" className="aboutPage">
      <header className="aboutHero">
        <div className="aboutLabel chapterLabel">
          <span>
            <b>IR–003</b> / Irian Durian
          </span>
          <span>Sheet 03 / 04</span>
        </div>
        <h1>Personnel record</h1>
        <div className="aboutLead">
          <p>
            I am a computer science student at UTA building software for drone
            operations and researching AI for manufacturing. I also work across
            interactive graphics, simulation, and technical education.
          </p>
          <div className="aboutLeadMeta">
            <span>B.S. Computer Science / UTA / Expected 2027</span>
            <a href="/Irian-Durian-Resume.pdf" target="_blank" rel="noreferrer">
              Open resume ↗
            </a>
          </div>
        </div>
      </header>

      <section className="storySection" aria-label="My story">
        <article className="storyChapter" data-reveal>
          <span className="storyNumber">03.01</span>
          <h2>Before the code</h2>
          <div>
            <p>
              I grew up wanting to become a comic artist. Drawing taught me to
              notice composition, rhythm, and small visual decisions. Chess and
              engineering gave that curiosity a structural side: I wanted to
              understand why things worked and how to build them myself.
            </p>
            <span className="storyTag">Origin / Visual thinking</span>
          </div>
        </article>

        <article className="storyChapter" data-reveal>
          <span className="storyNumber">03.02</span>
          <h2>Finding software</h2>
          <div>
            <p>
              After flight school became financially out of reach, I found
              programming through a moment of pure curiosity. One line of Python
              became a path into web development, graphics, simulations, and a
              field where art and engineering no longer had to compete.
            </p>
            <span className="storyTag">Shift / Python to the web</span>
          </div>
        </article>

        <article className="storyChapter" data-reveal>
          <span className="storyNumber">03.03</span>
          <h2>What I do now</h2>
          <div>
            <p>
              I build interactive software, teach game development, and help
              teams use AI tools thoughtfully. My current work spans creative
              front-end systems, graphics programming, simulation, developer
              enablement, and technical education.
            </p>
            <Link href="/pages/skills">Explore my capabilities ↗</Link>
          </div>
        </article>
      </section>

      <section className="experienceSection" aria-labelledby="experience-title">
        <div className="aboutLabel chapterLabel">
          <span>
            <b>03.04</b> / Experience
          </span>
          <span>2023—Present</span>
        </div>
        <div className="experienceIntro" data-reveal>
          <h2 id="experience-title">Employment history</h2>
          <p>
            A mix of engineering, community leadership, and hands-on education
            informs the way I approach digital products.
          </p>
        </div>
        <div className="experienceList">
          {experience.map((item, index) => (
            <article
              className="experienceRow"
              key={`${item.organization}-${item.role}`}
              data-reveal
            >
              <span className="experienceNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="experienceRole">
                <h3>{item.role}</h3>
                <p>{item.organization}</p>
              </div>
              <div className="experienceSummary">
                <p>{item.summary}</p>
                <span>{item.detail}</span>
              </div>
              <div className="experienceTime">
                <span>{item.period}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="interestsSection" aria-labelledby="interests-title">
        <div className="aboutLabel chapterLabel">
          <span>
            <b>03.05</b> / Outside the screen
          </span>
          <span>Interactive index</span>
        </div>
        <div className="interestsIntro" data-reveal>
          <h2 id="interests-title">Interests and models</h2>
          <p>Use the controls or arrow keys to move through the collection.</p>
        </div>
        <InterestsShowcaseClient />
      </section>
    </main>
  );
}
