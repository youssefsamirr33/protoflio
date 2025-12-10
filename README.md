# Marketing Portfolio Website

A modern, responsive portfolio website for a marketing specialist built with React and TailwindCSS.

## Features

- **Profile Section**: Display profile image, name, job title, description, and contact information
- **Experience Section**: Showcase work experience in a grid layout
- **Clients Section**: Display client logos in a responsive grid
- **Reels Section**: Video gallery with hover preview and modal playback
- **Voice Over & Script Section**: Tabbed interface with audio players and PDF scripts
- **Designs Gallery**: Image gallery with lightbox functionality

## Tech Stack

- React 18
- TailwindCSS 3
- Vite
- React Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ProfileSection.jsx
│   ├── ExperienceSection.jsx
│   ├── ClientsSection.jsx
│   ├── ReelsSection.jsx
│   ├── VoiceoverSection.jsx
│   └── DesignsSection.jsx
├── data/
│   ├── profile.js
│   ├── experience.js
│   ├── clients.js
│   ├── reels.js
│   ├── voiceover.js
│   └── designs.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Updating Content

All content is stored in data files located in `src/data/`. Simply edit these files to update:

- **Profile**: `src/data/profile.js`
- **Experience**: `src/data/experience.js`
- **Clients**: `src/data/clients.js`
- **Reels**: `src/data/reels.js`
- **Voice Over**: `src/data/voiceover.js`
- **Designs**: `src/data/designs.js`

### Adding Media Files

Place your media files in the `public` directory:

- Profile images: `public/images/profile.jpg`
- Client logos: `public/images/clients/`
- Reel videos: `public/videos/reels/`
- Reel thumbnails: `public/images/reels/`
- Design images: `public/images/designs/`
- Audio files: `public/audio/voiceover/`
- PDF scripts: `public/pdfs/scripts/`

### Styling

The color scheme and typography can be customized in:
- `tailwind.config.js` - Color palette and fonts
- `src/index.css` - Global styles and utilities

## Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

