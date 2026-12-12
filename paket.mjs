import { mkdirSync, cpSync } from 'node:fs'
mkdirSync('dist', { recursive: true })
for (const path of ['public', 'index.html', 'build']) cpSync(path, 'dist/' + path, { recursive: true })
