// After `next build`, copy the static export from .next-build to out/ (the folder hosts deploy).
import { rmSync, cpSync, readdirSync } from 'node:fs';
rmSync('out', { recursive: true, force: true });
cpSync('.next-build', 'out', { recursive: true, filter: (src) => !/[\\/](cache|server|types|trace|diagnostics)([\\/]|$)/.test(src.replace(/^\.next-build/, '')) });
console.log('Exported to out/:', readdirSync('out').length, 'entries');
