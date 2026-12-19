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
        <AircraftDrawing />
        <div className="flightIntro">
          <h1 id="intro">Irian Durian</h1>
          <p className="flightRole">Software engineer</p>
          <p className="flightFocus">Drone software / AI research / Graphics</p>
          <div className="sheetId">
            IR–001 <span>Sheet 01 / 04</span>
          </div>
          <Link className="flightAction" href="/pages/projects">
            Project archive <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <section className="featuredWork" aria-labelledby="work">
        <header>
          <h2 id="work">Program index</h2>
          <Link href="/pages/projects">Full archive ↗</Link>
        </header>
        <div className="featuredGrid">
          {featured.map((p) => (
            <a
              href={"/pages/projects#ir-" + p.index.slice(-2)}
              key={p.index}
              className="featuredProject"
            >
              <div className="fileMeta">
                <span>{p.type}</span>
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
          <h2>Personnel</h2>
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
