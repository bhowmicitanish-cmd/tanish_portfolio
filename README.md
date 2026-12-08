# TANISH® — Personal Digital Space

A highly visual, responsive personal website built using **HTML5, CSS3, and vanilla JavaScript**. No frameworks, build tools, or package installation are required.

## Run it

1. Extract the project folder.
2. Open `index.html` in a modern browser.
3. For local development, open the folder in VS Code and use Live Server. The site also works as a static folder on most hosting services.

## Your photographs are already included

All seven photographs you supplied are copied into `assets/images/`:

| File | Used for |
|---|---|
| `portrait-dark-shirt.jpg` | Homepage hero and gallery |
| `portrait-outdoors.jpg` | About-style portrait and gallery |
| `gym-pose.jpg` | Fitness gallery |
| `gym-mirror.jpg` | Fitness gallery |
| `gym-floor.jpg` | Fitness gallery |
| `traditional-look.jpg` | Life gallery |
| `night-out.jpg` | Life gallery |

The images are your provided originals, resized only through normal browser display rules; the files themselves are preserved as optimized JPEG copies.

## Personalize the content

Edit `js/config.js` to change:

- Your name and email address.
- YouTube, GitHub, and Instagram URLs.
- The four entries in the Now section.
- The random thoughts in the green quote panel.

The sample email and social URLs are placeholders. Replace them before publishing.

## Replace or add images

1. Put your new image in `assets/images/`.
2. To replace an existing photo without touching the HTML, use the same filename.
3. To add a new gallery photo, copy one `.gallery-card` block in `index.html` and update its `data-category`, `data-image`, `data-caption`, `img src`, and `alt` text.
4. The supported gallery categories are `fitness`, `portrait`, and `life`; add a matching filter button if you create another category.

Use descriptive filenames and accurate `alt` text. JPG and WebP are recommended for photographs.

## Change the design

- `css/style.css` — all styling, responsive layouts, motion, and the colour system.
- The `:root` block at the top of `css/style.css` contains the main theme variables.
- `index.html` — section content and image placement.
- `js/main.js` — interactions, gallery lightbox, terminal commands, animation triggers, theme persistence, and clock.

## Included interactions

- Intro loading animation.
- Scroll progress line and compact sticky header.
- Section-aware active navigation.
- India Standard Time clock.
- Dark/light theme toggle (saved in local browser storage).
- Scroll-triggered reveal animations.
- Subtle hero photo tilt and pointer ambience on desktop.
- Magnetic CTA interaction.
- Animated ticker and project visuals.
- Gallery filters and full-screen lightbox with keyboard navigation.
- Random thought generator.
- Quick command terminal. Click the floating terminal control or press `/`; commands include `help`, `about`, `work`, `now`, `gallery`, `contact`, `time`, and `clear`.
- Reduced-motion support for visitors who request it in their OS/browser settings.

## Important publishing notes

This is a static frontend. It does not include an admin upload backend. To publish new photos, add them to `assets/images/` and update the gallery markup, then redeploy the folder. Browser-only uploads would not permanently update the website for other visitors; persistent uploads need a backend or storage service.

Before publishing, replace the example email and social profile URLs in `js/config.js`.
