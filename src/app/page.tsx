import Link from "next/link";
import Image from "next/image";
import AircraftDrawing from "./components/AircraftDrawing";
import { projects } from "./projects";
import "./styles/homePage.css";

const featured = ["Satellite Tracker", "Drowsiness Detector"].flatMap((title) =>
  projects.filter((project) => project.title === title),
);

export default function Home() {
  return (
    <main id="main-content" className="flightHome">
      <section className="flightHero" aria-labelledby="intro">
        <div className="heroMeta">
          <span className="heroMetaId">
            <span className="heroId">IR&ndash;001</span> / Engineering portfolio
          </span>
          <span className="heroReticle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="7.5" />
              <circle cx="12" cy="12" r="2" />
              <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
            </svg>
          </span>
        </div>
        <p className="heroEyebrow">Software engineer &middot; Creative technologist</p>
        <h1 id="intro">Building systems that make complex ideas tangible.</h1>
        <p className="heroLead">
          <strong>Irian Durian</strong>{" — "}Software engineer working across autonomous systems, computer graphics, simulation, and AI.
        </p>
        <div className="heroActions">
          <Link className="heroAction heroActionPrimary" href="/pages/projects">
            Explore projects <span aria-hidden="true">↗</span>
          </Link>
          <a
            className="heroAction"
            href="/Irian-Durian-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View r&eacute;sum&eacute; <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="heroFooter">
          <span>Graphics / AI / Autonomous systems</span>
          <span>01 / 04</span>
        </div>
      </section>
      <section className="flightDrawing" aria-label="Experimental aircraft drawing">
        <AircraftDrawing />
      </section>
      <section className="featuredWork" aria-labelledby="work">
        <header>
          <h2 id="work">Selected engineering work</h2>
          <Link href="/pages/projects">All case studies &rarr;</Link>
        </header>
        <div className="featuredGrid">
          {featured.map((p) => (
            <a
              href={"/pages/projects#ir-" + p.index.slice(-2)}
              key={p.index}
              className="featuredProject"
            >
              <div className="fileMeta">
                <span>IR–{p.index} / {p.type}</span>
                <span>{p.year}</span>
              </div>
              {p.media && (
                <div className="projectPreview">
                  <Image
                    src={
                      p.media.endsWith(".gif")
                        ? p.media.replace(".gif", "-preview.jpg")
                        : p.media
                    }
                    alt={p.alt}
                    width={720}
                    height={405}
                    sizes="(max-width: 560px) 94vw, 46vw"
                  />
                </div>
              )}
              <div className="projectCaption">
                <h3>{p.title}</h3>
                <span aria-hidden="true">&rarr;</span>
              </div>
              <p className="featuredSummary">{p.description}</p>
              <small>{p.stack}</small>
              <span className="caseStudyLink">Read case study <span aria-hidden="true">&rarr;</span></span>
            </a>
          ))}
        </div>
      </section>
      <section className="flightProfile">
        <Image src="/headshot.png" width={96} height={96} alt="Irian Durian" />
        <div>
          <h2>About the engineer</h2>
          <p>
            I build interactive software, teach game development, and explore
            the space between art and engineering.
          </p>
          <Link href="/pages/about">Read my story &rarr;</Link>
        </div>
        <a
          href="https://www.linkedin.com/in/iriandurian/"
          target="_blank"
          rel="noreferrer"
        >
          Get in touch &rarr;
        </a>
      </section>
    </main>
  );
}
