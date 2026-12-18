import fourYearsCover from '../assets/images/four-years-cover.jpg';
import fourYears520 from '../assets/images/four-years-cover-520w.webp';
import fourYears864 from '../assets/images/four-years-cover-864w.webp';
import eoeCover from '../assets/images/eoe-cover.jpg';
import eoe520 from '../assets/images/eoe-cover-520w.webp';
import eoe864 from '../assets/images/eoe-cover-864w.webp';
import officeNightCover from '../assets/images/office-night-cover.jpg';
import officeNight520 from '../assets/images/office-night-cover-520w.webp';
import officeNight864 from '../assets/images/office-night-cover-864w.webp';
import type { ResponsiveImageSource } from '../components/ResponsivePicture';

export type StorySection = 'finished' | 'wip';
export type StoryStatus = 'Finished' | 'Currently Writing';
export type StoryVisualKind = 'march' | 'college' | 'apocalypse' | 'office';

export interface Story {
  /** URL-friendly unique identifier (used for deep links like #story=someone-i-met-in-march) */
  slug: string;
  /** Editorial index number shown on the card */
  issueNumber: string;
  /** Display title */
  title: string;
  /** Which shelf/chapter the story belongs to */
  section: StorySection;
  /** Genre line */
  genre: string;
  /** Published / writing status */
  status: StoryStatus;
  /** Visual atmosphere type driving custom cover effects */
  visualKind: StoryVisualKind;
  /** Cover image path string or responsive WebP/JPEG bundle; 'march' renders a bespoke multi-layered illustrated canvas scene */
  coverImage?: string | ResponsiveImageSource;
  coverAlt: string;
  /** One-line atmospheric hook visible on hover/detail */
  hookLine: string;
  /** Main introduction or teaser paragraphs displayed in the story-detail modal */
  introParagraphs: string[];
  /** Casual handwritten-style author margin note shown in the detail modal */
  authorNote: string;
  /** Compact atmospheric tags for the modal metadata strip */
  atmosphereNotes: string[];
  /** Accent color tokens tuned per story */
  accentColor: string;
}

/**
 * STORIES CATALOG
 * To publish a new story, duplicate any object below, give it a unique `slug`,
 * set `section` to 'finished' or 'wip', and save. The layout updates automatically.
 */
export const STORIES: Story[] = [
  {
    slug: 'someone-i-met-in-march',
    issueNumber: '01',
    title: 'Someone I Met in March',
    section: 'finished',
    genre: 'Innocent Romance | School Love | Coming of Age',
    status: 'Finished',
    visualKind: 'march',
    coverAlt:
      'Sunlit Indian school classroom in March with teak wooden desks, an open ruled notebook, blue fountain pen, and warm morning light shafts.',
    hookLine: 'Two roll numbers, ten exam mornings, and a silence that spoke first.',
    introParagraphs: [
      'March has a strange kind of light—warm enough to make ceiling fans feel lazy, sharp enough to turn dust motes into gold above half-filled answer sheets.',
      'Assigned to neighbouring desks during final examination week, two students who barely knew each other’s names begin sharing borrowed pens, whispered guesses outside the hall, and quiet glances across the corridor before the bell rings.',
      'Nothing dramatic happens. No grand declarations—only ten fleeting exam mornings, a half-forgotten fold of paper, and the unmistakable ache of an innocent first crush you only truly recognize once the exams are over.',
    ],
    authorNote:
      'Started as a two-page memory sketch about ceiling fans and blue ink smudges; turned into the softest thing I have written.',
    atmosphereNotes: ['Warm March morning', 'Exam hall silence', 'First crush'],
    accentColor: '#C85A32',
  },
  {
    slug: 'four-years-of-us',
    issueNumber: '02',
    title: 'Four Years of Us – A Story of First Love',
    section: 'finished',
    genre: 'Romance | College Life | Emotional Fiction',
    status: 'Finished',
    visualKind: 'college',
    coverImage: {
      fallback: fourYearsCover,
      webp520: fourYears520,
      webp864: fourYears864,
    },
    coverAlt:
      'Two college students walking side-by-side down a warm afternoon sunlit stone campus corridor framed by bougainvillea.',
    hookLine: 'Eight semesters felt infinite until the last afternoon bell.',
    introParagraphs: [
      'In the first year, four years feels like forever. Every empty stone corridor, late canteen chai, and afternoon lecture you swore you would attend becomes part of an unspoken rhythm shared with the people sitting beside you.',
      'Four Years of Us follows two college students navigating crowded friendships, quiet late-evening walks across campus, and a first love that grows naturally in the spaces between deadlines and laughter.',
      'But life rarely stays on the timetable you planned in freshman year—and some memories stay sharpest precisely because time insists on moving forward.',
    ],
    authorNote:
      'Warning: keep a cup of tea nearby for the third act. Yes, I overthought the ending for three weeks.',
    atmosphereNotes: ['Golden hour corridors', 'Campus nostalgia', 'Growing up'],
    accentColor: '#A9492C',
  },
  {
    slug: 'eoe-end-of-world',
    issueNumber: '03',
    title: 'EoE – End of World',
    section: 'wip',
    genre: 'Fantasy | Thriller | Apocalyptic Fiction',
    status: 'Currently Writing',
    visualKind: 'apocalypse',
    coverImage: {
      fallback: eoeCover,
      webp520: eoe520,
      webp864: eoe864,
    },
    coverAlt:
      'A hooded silhouette standing before shattered ancient monoliths beneath a burning ember horizon and dark storm clouds.',
    hookLine: 'When the sky forgets how to clear, survival stops being the hardest part.',
    introParagraphs: [
      'The world does not end all at once. First, the skies turn the color of cooled ash, and entire cities fall quiet before anyone agrees on what caused the silence.',
      'Across a fractured landscape where old rules no longer hold and unseen forces reshape what remains of civilization, scattered survivors are forced to choose between trusting strangers in the dark or confronting the terrifying uncertainty of what comes next.',
      'EoE – End of World is a slow-burn apocalyptic fantasy thriller about fragile alliances, collapsing certainties, and the quiet dread of realizing the end might only be the first chapter.',
    ],
    authorNote:
      'Currently drafting Chapter 9 and pretending the lore spreadsheet isn’t longer than my day-job sprint board.',
    atmosphereNotes: ['Collapsing horizons', 'Unseen silhouettes', 'Slow-burn dread'],
    accentColor: '#D46A3C',
  },
  {
    slug: 'office-night',
    issueNumber: '04',
    title: 'Office Night',
    section: 'wip',
    genre: 'Horror | Supernatural Thriller',
    status: 'Currently Writing',
    visualKind: 'office',
    coverImage: {
      fallback: officeNightCover,
      webp520: officeNight520,
      webp864: officeNight864,
    },
    coverAlt:
      'An empty modern office corridor late at night with a flickering ceiling panel and a single glowing computer monitor behind dark glass.',
    hookLine: 'Everyone swiped out at 7:15 PM. So why is bay four still logged in?',
    introParagraphs: [
      'At nine in the morning, the third floor is harmless—coffee mugs, badge readers, keyboard clatter, and fluorescent tubes humming over identical desks.',
      'After midnight, the same floor becomes a maze of glass reflections and long, air-conditioned corridors where one overhead tube refuses to stay steady and an empty workstation wakes up on its own.',
      'Office Night explores what happens inside an ordinary workplace once the last employee leaves for the evening—when the security logs stop making sense, and the silence outside your cubicle starts answering back.',
    ],
    authorNote:
      'Do NOT write scenes for this story at 1:30 AM right after finishing an IT production deployment. Speaking from experience.',
    atmosphereNotes: ['After hours', 'Flickering bay 4', 'Liminal dread'],
    accentColor: '#9E333E',
  },
];
