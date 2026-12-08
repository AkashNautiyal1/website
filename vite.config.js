import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { copyFileSync } from 'node:fs';

export default defineConfig({
    plugins: [{
        name: 'static-deployment-files',
        closeBundle() {
            for (const file of ['staticwebapp.config.json', 'robots.txt', 'sitemap.xml']) {
                copyFileSync(
                    fileURLToPath(new URL(file, import.meta.url)),
                    fileURLToPath(new URL(`dist/${file}`, import.meta.url)),
                );
            }
        },
    }],
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(new URL('index.html', import.meta.url)),
                notFound: fileURLToPath(new URL('404.html', import.meta.url)),
            },
        },
    },
});
