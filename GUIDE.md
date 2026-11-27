# Website Owner Guide — Dolapo Oseni Portfolio

Welcome! This short guide explains how your website is organized and how to update your content safely, even if you are brand new to coding.

## 1. Where Your Content Lives (Most Important File)

Almost everything you will ever want to edit is inside one single file:

- `src/data/siteContent.ts`

Inside that file, you can update:

- **Your Name & Role Line**: `owner.name`, `owner.roleLine`, `owner.availabilityLabel`
- **Public Email**: `owner.email` (`dolapooseni9@gmail.com`)
- **Calendly Call Link**: `owner.calendlyUrl`
  - Right now this is `""` (empty), so the call button says **"Request a call"** and opens a pre-filled email.
  - When you have your real public Calendly link (for example, `https://calendly.com/your-link/30min`), paste it inside the quotes. The button will automatically switch to **"Book a call"** and open Calendly directly.
- **Home & About Text**: `hero`, `intro`, and `about.bioParagraphs`
- **Freelance Profile Links**: `profiles` (LinkedIn, Upwork, Contra, Hubstaff, Paperza, Fiverr)
- **Portfolio Projects**: `projects` (currently empty `[]`)
- **Client Reviews**: `reviews` (currently empty `[]`)
  - Note: The **Reviews** navigation link and section stay hidden until you add at least one real review to `reviews`.

## 2. Updating Your Portrait Photo

Your current portrait is already stored at `public/images/dolapo-portrait.jpg` and active on the Home and About pages. To swap it later:

1. Copy your new image (`.jpg`, `.png`, or `.webp`) into `public/images/`.
2. Open `src/data/siteContent.ts` and update `about.portrait.src` to match the filename (for example `"/images/new-photo.jpg"`).
3. Update `about.portrait.alt` to describe the new photo.

## 3. Where Your Connected "DO" Logo Lives

Your custom connected/interlocking **DO** monogram is stored in two places:

- **Website Logo Component**: `src/components/DoMonogram.tsx` (used in the top header, intro splash screen, home emblem, portrait placeholder, and 404 page)
- **Browser Tab Icon (Favicon)**: `src/app/icon.svg`

If you want to change the pink color (`#FF3B8B` / `#FF88BC`) or stroke thickness later, those two SVG files are the only files to edit.

## 4. Previewing Your Website Locally

Open a terminal inside this project folder (`c:\Dolapo Oseni Website`) and run:

- Start development server: `npm.cmd run dev` (then open `http://localhost:3000` in your browser)
- Check code & types before publishing: `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`

*(Tip: On Windows PowerShell, using `npm.cmd` avoids PowerShell script execution policy errors.)*
