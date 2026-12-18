/**
 * Central site identity, contact links, and About Me copy.
 * Edit `instagramUrl` and `email` here when ready to replace the placeholders.
 */
export const siteConfig = {
  brandName: 'J.K. JAY',
  siteTitle: 'J.K. Jay – Writer | Storyteller',
  tagline: 'Some stories are written. Some stories refuse to leave your head.',
  disciplineLine: 'Independent Writer | Fiction | Romance | Thriller | Fantasy',
  heroIntro:
    "I'm a writer who spends more time creating fictional problems than solving real ones.",
  location: 'Andhra Pradesh, India',

  // Replace these two strings with your live details whenever ready:
  instagramUrl: '[YOUR INSTAGRAM PROFILE URL]',
  email: '[YOUR EMAIL ADDRESS]',

  aboutParagraphs: [
    "Hey, I'm J.K. Jay.",
    "I work in IT to pay my bills and write fiction to keep my brain busy with problems that don't actually exist.",
    "I'm from Andhra Pradesh, India. I enjoy reading stories, overthinking fictional characters and occasionally convincing myself that the next chapter will only take 20 minutes.",
    'I write romance, fantasy, thrillers and pretty much anything that gives me an interesting story to tell.',
    "I'm still figuring things out, learning along the way, and hopefully creating stories that stay with someone long after they finish reading.",
    'Anyway, welcome to my little corner of fiction.',
  ],

  contactHeading: 'Got a story to share? Or just want to say hello?',
  contactSubcopy:
    "Whether you finished a piece at 2 a.m., want to talk character arcs, or just feel like dropping a quick note — my corner of the internet is always open.",
} as const;

export const isLiveUrl = (value: string): boolean =>
  /^https?:\/\//i.test(value.trim());

export const isLiveEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
