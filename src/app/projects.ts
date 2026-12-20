type Project = {
  index: string;
  title: string;
  description: string;
  type: string;
  stack: string;
  year: string;
  media?: string;
  mediaType?: "video";
  alt: string;
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    index: "02.00",
    title: "MavGrades",
    description:
      "A university analytics platform used by more than 10,000 people. Its search system draws on more than 50,000 records and was tuned for faster results.",
    type: "Education Analytics",
    stack: "React / Next.js / SQLite",
    year: "2026",

    alt: "MavGrades course and professor search homepage",
    media: "/projectPageAssets/mavgrades.png",
    href: "https://www.mavgrades.com/",
    linkLabel: "Live site",
  },
  {
    index: "02.10",
    title: "TallyCat",
    description:
      "An Android inventory tool for tracking equipment, checkout activity, and returns through QR codes and Firestore transactions.",
    type: "Android Application",
    stack: "Java / Android SDK / Firebase",
    year: "2026",

    alt: "Artwork from the TallyCat inventory app",
    media: "/projectPageAssets/tallycat.png",
    href: "https://github.com/saucypilot/inventory-tracker",
    linkLabel: "View source",
  },

  {
    index: "02.01",
    title: "Fluid Simulation",
    description:
      "A GPU-accelerated fluid dynamics experiment with real-time advection, pressure solving, vorticity, and multi-touch dye interaction.",
    type: "Interactive Graphics",
    stack: "WebGL2 / GLSL",
    year: "2026",
    media: "/projectPageAssets/fluidSimulation.gif",
    alt: "Colorful real-time fluid simulation",
    href: "https://github.com/saucypilot/webGL-Fluid-Simulation",
  },
  {
    index: "02.02",
    title: "Drowsiness Detector",
    description:
      "A real-time safety system that analyzes facial landmarks, eye aspect ratio, and head pose to recognize signs of fatigue.",
    type: "Computer Vision",
    stack: "Python / OpenCV / MediaPipe",
    year: "2026",
    media: "/projectPageAssets/drowsinessDetector.gif",
    alt: "Drowsiness detection interface tracking facial landmarks",
    href: "https://github.com/saucypilot/Drowsiness-detector",
  },
  {
    index: "02.03",
    title: "Solar System",
    description:
      "An explorable 3D solar system with orbiting planets, moons, an asteroid belt, and procedural shooting stars.",
    type: "3D Simulation",
    stack: "Three.js / JavaScript",
    year: "2025",
    media: "/projectPageAssets/solarSystem.webm",
    mediaType: "video",
    alt: "Solar system simulation demo",
    href: "https://github.com/saucypilot/Solar-system-simulator",
  },
  {
    index: "02.04",
    title: "HackUTA 2024",
    description:
      "The official digital home for a 24-hour university hackathon, designed to make schedules, onboarding, and event details easy to navigate.",
    type: "Event Platform",
    stack: "React / Next.js",
    year: "2024",
    media: "/projectPageAssets/hackUTA.png",
    alt: "HackUTA 2024 website",
    href: "https://hackuta.org/",
    linkLabel: "Live site",
  },
  {
    index: "02.05",
    title: "Sand Simulator",
    description:
      "A C++ cellular simulator combining falling particles with rigid-body motion on a large interactive grid.",
    type: "Physics Simulation",
    stack: "C++ / SDL2",
    year: "2025",
    media: "/projectPageAssets/sandSimulator.gif",
    alt: "Sand and bouncing circles physics simulation",
    href: "https://github.com/saucypilot/Sand-simulator",
  },
  {
    index: "02.06",
    title: "Triv.io",
    description:
      "A collaborative study platform that turns uploaded notes into live multiplayer quizzes with AI-generated questions and leaderboards.",
    type: "AI Web Application",
    stack: "React / Auth0 / Gemini",
    year: "2024",
    media: "/projectPageAssets/trivio.gif",
    alt: "Triv.io collaborative quiz interface",
    href: "https://github.com/Ashishrupani/Triv.io",
  },
  {
    index: "02.07",
    title: "Cube Game",
    description:
      "A browser-based 3D game exploring movement, jumping, gravity, collision detection, and progressively incoming obstacles.",
    type: "Browser Game",
    stack: "Three.js / JavaScript",
    year: "2024",
    media: "/projectPageAssets/threejsCubeGame.webm",
    mediaType: "video",
    alt: "Three.js cube game demo",
    href: "https://github.com/saucypilot/threejs-cube-game",
  },
  {
    index: "02.08",
    title: "Xquisite Dance",
    description:
      "A site for the UTA social dance club with class information, videos, and community links.",
    type: "Client Website",
    stack: "React / Next.js",
    year: "2024",
    media: "/projectPageAssets/xquisite.png",
    alt: "Xquisite Dance Center homepage for the UTA social dance club",
    href: "https://xquisitedancecenter.vercel.app/",
    linkLabel: "Live site",
  },
  {
    index: "02.09",
    title: "Satellite Tracker",
    description:
      "A live orbital visualization of thousands of spacecraft, with trajectory playback and ground-station pass predictions.",
    type: "Data Visualization",
    stack: "JavaScript / Three.js / SGP4 / CelesTrak",
    year: "2026",
    media: "/projectPageAssets/satelliteTracker.gif",
    alt: "Satellite Tracker interface visualizing orbital data",
    href: "https://github.com/saucypilot/Satellite-tracker",
  },
];
