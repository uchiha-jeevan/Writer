# J.K. Jay – Writer | Storyteller

A responsive personal fiction portfolio designed for independent writer **J.K. Jay**.

## Quick Customization Guide

### 1. Update Instagram & Email
Open [`src/data/siteConfig.ts`](src/data/siteConfig.ts) and replace the two placeholder strings:

```ts
instagramUrl: 'https://instagram.com/yourhandle',
email: 'you@example.com',
```

### 2. Publish or Edit Stories
Open [`src/data/stories.ts`](src/data/stories.ts) and add a new entry to the `STORIES` array. Set `section` to `'finished'` or `'wip'`, provide a unique `slug`, and save.

### 3. Swap the About Desk Photo
Replace [`src/assets/images/about-desk.jpg`](src/assets/images/about-desk.jpg) with any portrait-oriented image (keeping the filename or updating the import in [`src/components/AboutSection.tsx`](src/components/AboutSection.tsx)).

## Development Commands

```bash
npm install
npm run dev
npm run build
```
