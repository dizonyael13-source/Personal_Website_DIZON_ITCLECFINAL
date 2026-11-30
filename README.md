# Yael Dizon – Personal Website

Built with Next.js (App Router). All content lives in `lib/data.js`.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Add your photo
Save a square photo as `public/avatar.jpg`. Until then the site shows an "AYD" monogram.

## Deploy
1. Create a new GitHub repository and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/dizonyael13-source/yael-portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com, click **Add New → Project**, import the repository, and click **Deploy** (defaults work).
3. Open the Vercel URL and test the nav links, copy buttons, GitHub link and mobile layout.
