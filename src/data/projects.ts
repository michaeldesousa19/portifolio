export interface ProjectBase {
  id: string;
  technologies: string[];
  image: string;
  screenshots: string[];
  github?: string;
  liveDemo?: string;
  placeholder: boolean;
}

export const projects: ProjectBase[] = [
  {
    id: "sentinel-vision",
    technologies: ["Python", "JavaScript", "HTML", "CSS"],
    image: "/projects/sentinel-vision.jpg",
    screenshots: ["/projects/sentinel-vision.jpg"],
    placeholder: false,
  },
  {
    id: "fraud-localizer",
    technologies: ["Python", "SQL", "SQLite"],
    image: "/projects/fraud-localizer.jpg",
    screenshots: ["/projects/fraud-localizer.jpg"],
    placeholder: false,
  },
  {
    id: "aegis-guard",
    technologies: ["Rust", "C#", "C", "YARA", "Python"],
    image: "/projects/aegis-guard.jpg",
    screenshots: ["/projects/aegis-guard.jpg"],
    placeholder: false,
  },
  {
    id: "black-watch",
    technologies: ["Python", "JavaScript", "HTML"],
    image: "/projects/black-watch.jpg",
    screenshots: ["/projects/black-watch.jpg"],
    placeholder: false,
  },
  {
    id: "vulnerability-checker",
    technologies: ["Python", "JavaScript", "HTML"],
    image: "/projects/vulnerability-checker.jpg",
    screenshots: ["/projects/vulnerability-checker.jpg"],
    placeholder: false,
  },
];
