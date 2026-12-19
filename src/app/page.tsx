import Link from "next/link";
import Image from "next/image";
import AircraftDrawing from "./components/AircraftDrawing";
import { projects } from "./projects";
import "./styles/homePage.css";

const featured = ["Satellite Tracker", "Fluid Simulation"].flatMap((title) =>
  projects.filter((project) => project.title === title),
);

export default function Home() {
  return (
    <main id="main-content" className="flightHome">
      <section className="flightHero" aria-labelledby="intro">
        <div className="flightIntro">
          <h1 id="intro">
            Irian <br />Durian<span>.</span>
          </h1>
          <p className="flightRole">Software engineer</p>
          <p className="flightFocus">
            Real-time graphics, physical simulation, and interactive systems.
          </p>
          <Link className="flightAction" href="/pages/projects">
            Project archive <span aria-hidden="true">→</span>
          </Link>
        </div>
        <AircraftDrawing />
      </section>
      <section className="featuredWork" aria-labelledby="work">
        <header>
          <h2 id="work">Selected projects</h2>
          <Link href="/pages/projects">Full archive ↗</Link>
        </header>
        <div className="featuredGrid">
          {featured.map((p) => (
            <a
              href={p.href}
              key={p.index}
              className="featuredProject"
              target="_blank"
              rel="noreferrer"
            >
              <div className="fileMeta"><span>{p.type}</span><span>{p.year}</span></div>
              <div className="projectPreview">
                <Image
                  src={p.media.replace(".gif", "-preview.jpg")}
                  alt={p.alt}
                  width={720}
                  height={405}
                  sizes="(max-width: 560px) 94vw, 46vw"
                />
              </div>
              <div className="projectCaption">
                <h3>{p.title}</h3>
                <span aria-hidden="true">↗</span>
              </div>
              <small>{p.stack}</small>
            </a>
          ))}
        </div>
      </section>
      <section className="flightProfile">
        <Image src="/headshot.png" width={96} height={96} alt="Irian Durian" />
        <div>
          <h2>About me</h2>
          <p>
            I build interactive software, teach game development, and explore
            the space between art and engineering.
          </p>
          <Link href="/pages/about">Read my story ↗</Link>
        </div>
        <a
          href="https://www.linkedin.com/in/iriandurian/"
          target="_blank"
          rel="noreferrer"
        >
          Get in touch ↗
        </a>
      </section>
    </main>
  );
}
