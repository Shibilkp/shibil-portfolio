# Shibil KP portfolio

Next.js 16, React 19, plain CSS, and three.js for the 3D phone.

## Run it on your computer

Needs Node 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000.

## Put it on Vercel (free)

1. Create an empty repository on GitHub, for example `portfolio`.
2. In this folder:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/Shibilkp/portfolio.git
       git push -u origin main

3. On https://vercel.com, sign in with GitHub, choose Add New, Project, and import the repository.
4. Leave every setting as it is and press Deploy.

Every later `git push` updates the site. If you buy a domain, add it in the Vercel project, then
set the environment variable `NEXT_PUBLIC_SITE_URL` to it (for example `https://shibilkp.com`) and redeploy.

## Change things

- Text, links, apps, skills: `data/site.js`
- Google Play button: paste the link into `playStore` for that app
- uFurno work: add lines to its `work` list
- Colours: the top of `app/globals.css`
- Photo: replace `public/shibil-kp.webp` (4:5 shape, 952 by 1190)
- CV: replace `public/shibil-kp-cv.pdf`
- Demo phone screens: `components/screens.js`
- 3D phone: `components/heroScene.js`
- Bug game: `components/Game.js`
- The contact form opens the visitor's own email app, so it needs no server
- Link preview picture: `app/opengraph-image.png`
