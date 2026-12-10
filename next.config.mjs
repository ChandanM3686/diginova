/* Static export only for `next build` (deploys to any host).
   In `next dev` export mode makes the router request /page.txt files that only exist after build (404s).
   Builds use their own folder so they never clash with a running dev server. */
const isBuild = process.argv.includes('build') || process.env.npm_lifecycle_event === 'build';
export default { ...(isBuild ? { output: 'export', distDir: '.next-build' } : {}), images: { unoptimized: true }, poweredByHeader: false };
