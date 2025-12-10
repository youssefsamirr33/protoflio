# Quick Setup Guide

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173`

## Adding Your Content

### 1. Profile Information
Edit `src/data/profile.js`:
- Update name, job title, description
- Add your profile image path
- Update contact information
- Add social media links

### 2. Experience
Edit `src/data/experience.js`:
- Add/remove experience items
- Update company names, positions, descriptions
- Add company logo paths

### 3. Clients
Edit `src/data/clients.js`:
- Add/remove client entries
- Update logo paths
- Add client website URLs

### 4. Reels
Edit `src/data/reels.js`:
- Add reel entries with:
  - Title
  - Thumbnail image path
  - Video file path
  - Description

### 5. Voice Over & Scripts
Edit `src/data/voiceover.js`:
- Add voiceover samples with audio file paths
- Add script PDFs with file paths

### 6. Designs
Edit `src/data/designs.js`:
- Add design entries with:
  - Title
  - Image path
  - Category
  - Description

## Media Files Organization

Create the following folder structure in the `public` directory:

```
public/
├── images/
│   ├── profile.jpg
│   ├── clients/
│   │   ├── edukido.png
│   │   ├── espressolab.png
│   │   ├── ata-art.png
│   │   ├── glamour.png
│   │   ├── athena.png
│   │   ├── ek-store.png
│   │   └── shutny.png
│   ├── reels/
│   │   ├── reel-1-thumb.jpg
│   │   ├── reel-2-thumb.jpg
│   │   └── ...
│   └── designs/
│       ├── design-1.jpg
│       ├── design-2.jpg
│       └── ...
├── videos/
│   └── reels/
│       ├── reel-1.mp4
│       ├── reel-2.mp4
│       └── ...
├── audio/
│   └── voiceover/
│       ├── commercial-1.mp3
│       ├── narrative-1.mp3
│       └── ...
└── pdfs/
    └── scripts/
        ├── brand-campaign.pdf
        ├── product-launch.pdf
        └── ...
```

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
- `beige.light` - Light background
- `beige.DEFAULT` - Card backgrounds
- `purple.light` - Light purple accents
- `purple.DEFAULT` - Primary purple
- `purple.dark` - Dark purple for text

### Fonts
The project uses:
- **Inter** - Main sans-serif font
- **Dancing Script** - Script font (available but not currently used)

To change fonts, update:
1. `index.html` - Google Fonts link
2. `tailwind.config.js` - Font family configuration

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to any static hosting service.

## Deployment

The site can be deployed to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions or deploy `dist` folder
- **Any static hosting**: Upload the `dist` folder contents

## Tips

1. **Image Optimization**: Compress images before adding them for better performance
2. **Video Format**: Use MP4 format for reels (H.264 codec recommended)
3. **Audio Format**: Use MP3 format for voiceover samples
4. **Responsive Images**: Ensure images are optimized for different screen sizes
5. **Fallback Images**: The components include fallback placeholders if images fail to load

