/* The software shown on /technology. To add an app, add one entry here:
   the page builds its card and its section from it.

   Pictures and videos live in public/software/. The repository is public, so
   only put a video there that is ready for anyone to see. Keep each one near
   12 MB (1080p, H.264, web-ready) so it starts quickly on a phone. */

export type Clip = {
  src: string;
  poster: string;
  length: string;
  label: string;
};

export type SoftwareApp = {
  id: string;
  name: string;
  /* Card at the top of the page */
  cardPicture: string;
  cardLine: string;
  /* The app's own section */
  headline: [string, string];
  line: string;
  points: string[];
  film: Clip;
  tour?: Clip;
  /* null = the demo is not online yet; the page then says "Demo coming soon" */
  demo: string | null;
};

export const apps: SoftwareApp[] = [
  {
    id: 'focus-portal',
    name: 'Focus Portal',
    cardPicture: '/software/focus-portal-card.jpg',
    cardLine: 'The whole team, in full view.',
    headline: ['Your whole team.', 'In full view.'],
    line: 'One place to run the day.',
    points: ['See who’s working right now', 'Schedules, time and pay together', 'Talk to the team. Anywhere.'],
    film: {
      src: '/software/focus-portal-film.mp4',
      poster: '/software/focus-portal-film.jpg',
      length: '1:04',
      label: 'Play the Focus Portal video, 1 minute',
    },
    tour: {
      src: '/software/focus-portal-tour.mp4',
      poster: '/software/focus-portal-tour.jpg',
      length: '1:24',
      label: 'Play the full Focus Portal tour, 1 minute 24 seconds',
    },
    demo: null,
  },
  {
    id: 'vibecheck-qa',
    name: 'VibeCheck QA',
    cardPicture: '/software/vibecheck-qa-card.jpg',
    cardLine: 'Call quality and coaching.',
    headline: ['Listen. Score.', 'Coach.'],
    line: 'Better calls, one agent at a time.',
    points: ['Practice before the first real call', 'Feedback the same day', 'Progress you can see'],
    film: {
      src: '/software/vibecheck-qa-film.mp4',
      poster: '/software/vibecheck-qa-film.jpg',
      length: '1:00',
      label: 'Play the VibeCheck QA video, 1 minute',
    },
    demo: 'https://vibecheck-qa-demo.web.app',
  },
];
