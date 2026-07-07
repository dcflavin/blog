// Portfolio projects for Wrong Models Only.
//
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
  /** project format shown on cards */
  kind: string;
  /** the thread this project belongs to */
  thread: string;
  /** optional outbound repo link */
  repo?: string;
  /** optional internal case-study page, e.g. "/projects/citibike-demand" */
  caseStudy?: string;
  /** optional preview image used on the projects index */
  preview?: string;
  /** mark the single featured project on the /projects page */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'citibike-demand',
    title: 'Forecasting Citi Bike demand',
    desc: 'A decision layer for one-day Citi Bike demand: conformalized quantile forecasts that restore 80% interval coverage, a 90th-percentile newsvendor rule for rebalancing, and an ops memo that turns uncertainty into a truck plan.',
    metric: '79.5% coverage',
    tech: 'Python · LightGBM · scikit-learn',
    kind: 'Probabilistic forecasting',
    thread: 'Models & their fudges',
    caseStudy: '/projects/citibike-demand',
  },
  {
    slug: 'citibike-forecast-audit',
    title: 'Which forecast should you trust?',
    desc: 'A granularity-and-horizon audit of ten demand-model families on 110M Citi Bike trips: the daily champion is the worst annual accountant, nothing honest beats "same day last year" at 90 days, and equal information makes a zero-shot foundation model tie a tuned tree. Final champion: the arithmetic mean.',
    metric: '20 models × 6 horizons',
    tech: 'Python · XGBoost · statsforecast · Chronos',
    kind: 'Forecast evaluation',
    thread: 'Models & their fudges',
    caseStudy: '/projects/citibike-forecast-audit',
    featured: true,
  },
  {
    slug: 'citibike-weather-geo',
    title: 'Citi Bike weather station explorer',
    desc: 'A MapLibre station explorer for 2023 Citi Bike demand: filter by temperature band, rain, time of day, and day type to see which parts of the network move with the weather.',
    metric: '1,110 stations',
    tech: 'MapLibre GL · Python · station-hour data',
    kind: 'Interactive map',
    thread: 'Models & their fudges',
    caseStudy: '/projects/citibike-weather-geo/',
    preview: '/projects/citibike-weather-geo/preview.png',
  },
  {
    slug: 'criteo-uplift',
    title: 'Who should get the ad?',
    desc: 'A/B testing done properly on a real 14M-user randomized experiment: randomization audit, doubly-robust ATE (the naive estimate was 13–25% inflated), T-learner uplift models validated on held-out randomization, and a targeting policy keeping 77% of the lift at 30% of the cost.',
    metric: '6.4× efficiency',
    tech: 'Python · LightGBM · scikit-learn',
    kind: 'Causal ML',
    thread: 'Models & their fudges',
    caseStudy: '/projects/criteo-uplift',
  },
  {
    slug: 'orbit-lab',
    title: 'Orbit Lab',
    desc: "An interactive applet that lays a perfect-circle model over a planet's true orbit and scores the fit live — R² and RMS update as you switch planets and toggle a heliocentric/geocentric origin.",
    // metric is the headline stat on the card. "Interactive" is honest; swap for
    // a real number (e.g. a planet count or best/worst R²) if you'd rather.
    metric: 'Interactive',
    tech: 'Astro · p5.js',
    kind: 'Interactive',
    thread: 'Models & their fudges',
    caseStudy: '/posts/holding-orbits-to-the-light',
  },
];
