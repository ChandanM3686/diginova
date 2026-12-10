# Jagruti Digital website

Next.js 15 (React 19), static export. Every page is pre-rendered HTML for SEO.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
npm run build    # creates the out/ folder
```

## Deploy
- **Netlify:** connect the repo (netlify.toml is ready), or run `npm run build` and drag the `out/` folder to app.netlify.com/drop.
- **Vercel:** import the repo. Framework: Next.js. vercel.json adds security headers.
- Then connect the domain, wait for HTTPS, and submit `https://diginova.co.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Edit
- Phone, email, domain, GTM ID: `lib/site.js`
- FAQ, projects, search entries: `lib/site.js`
- Home page sections: `app/page.jsx`
- Legal text: `lib/legal.js`
- Styles and animation: `app/globals.css`
- If the domain is not diginova.co.in, change it in `lib/site.js`, `public/llms.txt`, `public/_redirects`, `vercel.json`.
