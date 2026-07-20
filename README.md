# The Raga Workshop

An editorial one-page website for The Raga Workshop, built with Next.js and designed for deployment through GitHub and Vercel.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local address shown in Terminal. The main site lives in `app/page.tsx`; visual styling is in `app/globals.css`.

## Put the project on GitHub

Create an empty GitHub repository, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Build The Raga Workshop website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/raga-workshop.git
git push -u origin main
```

## Deploy with Vercel

1. In Vercel, choose **Add New → Project**.
2. Import the GitHub repository.
3. Keep the detected framework as **Next.js**.
4. Deploy. Future pushes to `main` will update the production site automatically.

The included `vercel.json` selects the standard Next.js build even though the project can also be packaged for ChatGPT Sites.
