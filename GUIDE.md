# Website Owner Guide — Dolapo Oseni Portfolio

Welcome! This short guide explains how your website is organized and how to update your content safely, even if you are brand new to coding.

## 1. Where Your Content Lives (Most Important File)

Almost everything you will ever want to edit is inside one single file:

- `src/data/siteContent.ts`

Inside that file, you can update:

- **Your Name & Tagline**: `owner.name`, `owner.roleLine`, `owner.availabilityLabel`, `hero`
- **Public Email**: `owner.email` (`dolapooseni9@gmail.com`)
- **Calendly Call Link**: `owner.calendlyUrl`
  - Currently `""` (empty), so call buttons display **"Request a call"** and open a pre-filled email.
  - Paste your real public Calendly link inside the quotes when ready and it will automatically switch to **"Book a call"**.
- **Services**: `services.groups` (currently organized around the 13 services you provided)
- **Google Drive Portfolio URL**: `googleDrive.url` and `googleDrive.buttonLabel`
- **Freelance Profile Links**: `profiles` (LinkedIn, Upwork, Contra, Hubstaff, Paperza, Fiverr)
- **Self-Initiated Concept Studies**: `concepts` (3 fictional showcase studies clearly labeled `"Self-initiated concept — not client work"`)
- **Client Case Studies**: `projects` (add real paid client projects here when ready)
- **Client Testimonials**: `reviews` (currently displays your 19 supplied testimonials)

## 2. Google Drive Portfolio Sharing Settings (Important)

Your **"View Portfolio & Samples"** button links directly to your Google Drive folder (`googleDrive.url` in `src/data/siteContent.ts`).

For visitors to be able to open that folder without requesting permission:

1. Open the folder in Google Drive and click **Share**.
2. Under **General access**, set it to **Anyone with the link**.
3. Set the role dropdown to **Viewer** (**never** choose *Editor* or *Commenter*).
4. Review every file inside that folder to confirm you have permission to share it publicly.

## 3. Updating Your Portrait Photo

Your portrait is saved at `public/images/dolapo-portrait.jpg` and displayed on the About page. To swap it later:

1. Copy your new image (`.jpg`, `.png`, or `.webp`) into `public/images/`.
2. Open `src/data/siteContent.ts` and update `about.portrait.src` and `about.portrait.alt`.

## 4. Where Your Connected "DO" Logo Lives

- **Website Logo Component**: `src/components/DoMonogram.tsx`
- **Browser Tab Icon (Favicon)**: `src/app/icon.svg`

## 5. Previewing & Checking Locally

Run these commands inside `C:\Dolapo Oseni Website`:

- Development preview: `npm.cmd run dev` (open `http://localhost:3000`)
- Quality checks (run one at a time):
  - `npm.cmd run lint`
  - `npm.cmd run typecheck`
  - `npm.cmd run build`
