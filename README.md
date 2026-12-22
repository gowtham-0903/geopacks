# Geopacks Website

A modern, high-performance single-page application for **Geopacks** (PET Bottles, Jars & Caps Manufacturer), built with React, Tailwind CSS, and GSAP.

## 🚀 Key Features

*   **Modern Design**: Styled with a teal (#388786) and white palette inspired by the "Renol" template.
*   **GSAP Animations**:
    *   Hero section with staggered text reveals.
    *   Scroll-triggered fade-ins and slide-ups.
    *   Interactive hover effects on product cards.
*   **Fully Responsive**: Mobile-first design with a custom hamburger menu.
*   **Core Sections**:
    *   **Hero**: Impactful landing with parallax effects.
    *   **About**: Company mission and values.
    *   **Services**: Product showcase (Bottles, Jars, Caps).
    *   **Process**: Visual workflow steps.
    *   **Contact**: Google Maps integration and functional contact form.
*   **Integrations**:
    *   Floating WhatsApp button for direct communication.
    *   Google Maps Embed API.

## 🛠️ Setup & Installation

### Prerequisites
*   Node.js (v18 or higher recommended)

### Installation
1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd geopacks
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Development
To start the development server:
```bash
npm start
# OR
npm run dev
```
Visit `http://localhost:5173` to view the app.

### Production Build
To create a production-ready build:
```bash
npm run build
```
The output will be generated in the `dist/` directory, ready for deployment to Netlify, Vercel, or any static host.

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, About, Services, Process, Contact
│   └── ui/           # Reusable UI elements (Buttons, Titles)
├── assets/           # Images and static resources
└── index.css         # Global styles & Tailwind directives
```

## 🎨 Tech Stack

*   **Framework**: React (Vite)
*   **Styling**: Tailwind CSS v3
*   **Animations**: GSAP (GreenSock Animation Platform)
*   **Icons**: Lucide React

## Product gallery

Use Node.js 22 LTS or a compatible recent version with npm. Run `npm ci`, then `npm run dev` and open `/gallery`. The terminal reports the number of local files it found and the number of distinct gallery photos. Restart Vite after adding or changing photos.

- Place the bottle photos in `stock images/Bottles images`. Subfolders and uppercase extensions work. JPEG, PNG, WebP, AVIF, TIFF, GIF, HEIC and HEIF are supported as still images. Identical files share one photo reference.
- When previewing from a separate Git worktree with no local bottle folder, the dev server also looks for this folder in the primary checkout of the same repository. Standard builds only read their own checkout.
- The original product pictures, homepage and About images, and two Cloudinary clips remain available even without the extra folder. Videos autoplay muted and loop with playback controls. The two editorial photos stay on Home and About only.
- The image originals stay in place. The gallery uses generated WebP previews under `public/pack-gallery/`. Filenames and camera metadata stay off the gallery page. Keep the raw folder and generated cache out of commits.

### After local review

A remote build cannot read an untracked folder on another computer. Run `npm run gallery:export` in the preview checkout to prepare resized copies for publication. Review the WebP files in `gallery-approved/` and remove any you do not want published, including older exports. Add the approved copies and jars.json to the review branch to preserve the local jar labels. The export command does not commit or upload anything. Pull request previews will show these new photos once the approved copies reach the branch.

Run `npm run build`, `npm run check:gallery`, `npm run check:seo` and `npm run check:enquiry` before release.
