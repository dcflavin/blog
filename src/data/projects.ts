// Portfolio projects for Wrong Models Only.
//
// PLACEHOLDER DATA — replace `desc`/`metric`/`tech`/links with real projects.
// Both the home page ("Selected work" strip) and /projects read from here, so
// editing this one file updates both. Each project is the technical end of a
// "thread" whose approachable first-pass lives in the writing.
export interface Project {
  slug: string;
  title: string;
  desc: string;
  /** headline stat shown on the card, e.g. "AUC 0.91" */
  metric: string;
  /** tech stack line */
  tech: string;
  /** the thread this project belongs to */
  thread: string;
  /** optional outbound repo link */
  repo?: string;
  /** mark the single featured project on the /projects page */
  featured?: boolean;
}

// Real projects. While empty, the home page hides its "Selected work" strip
// and /projects shows an empty-state message.
export const projects: Project[] = [
  {
    slug: 'orbit-lab',
    title: 'Orbit Lab',
    desc: "An interactive applet that lays a perfect-circle model over a planet's true orbit and scores the fit live — R² and RMS update as you switch planets and toggle a heliocentric/geocentric origin.",
    // metric is the headline stat on the card. "Interactive" is honest; swap for
    // a real number (e.g. a planet count or best/worst R²) if you'd rather.
    metric: 'Interactive',
    tech: 'Astro · p5.js',
    thread: 'Models & their fudges',
    // repo: 'https://github.com/...',  // TODO: add the public repo URL
    featured: true,
  },
];
