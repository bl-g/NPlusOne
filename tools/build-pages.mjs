import {cp, mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const resources = path.join(root, 'nplusone-runtime-frontend/src/main/resources');
const target = path.join(root, 'docs/tour');
await mkdir(target, {recursive: true});
await cp(path.join(resources, 'static'), target, {recursive: true});
// One content version invalidates the complete module graph when any source changes.
const assets = (await readdir(target, {recursive: true})).filter(file => /\.(js|css)$/.test(file)).sort();
const hash = createHash('sha256');
for (const file of assets) hash.update(await readFile(path.join(target, file)));
const version = hash.digest('hex').slice(0, 16);
for (const file of assets) {
    const location = path.join(target, file);
    const source = await readFile(location, 'utf8');
    await writeFile(location, source.replace(/\?v=[a-z0-9]+/g, `?v=${version}`));
}
for (const template of ['index.html', 'search-page.html']) {
let html = await readFile(path.join(resources, 'templates', template), 'utf8');
html = html
    .replace(/ xmlns:th="[^"]*"/g, '')
    .replace(/th:(href|src)="@\{\/([^}(]+)(?:\(v=([^)]*)\))?\}"/g,
        (_, attribute, file, version) => `${attribute}="./${file}${version ? `?v=${version}` : ''}"`)
    .replace(/<button th:if="\$\{callRequestsTasks\}"[\s\S]*?<\/button>/g, '')
    .replace(/<script th:inline="javascript">[\s\S]*?<\/script>/,
        '<script>window.nplusoneStaticDemo = true; window.nplusoneHideProxyFrames = true; window.nplusoneCallRequestsTasks = false;</script>')
    .replace('<title>NPlusOne</title>', '<title>NPlusOne · Interactive tour</title>')
    .replace('href="./search-page"', 'href="./search-page.html"')
    .replace('href="./live"', 'href="./index.html"')
    .replace('<header>', '<header class="pages-demo-header">')
    .replace(/<div id="(?:connection-status|search-status)"/, match => '<a class="pages-faq-button" href="../"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back to FAQ</span></a>' + match)
    .replace('</head>', `<style>
        /* This navigation belongs only to the generated GitHub Pages demo. */
        main > header.pages-demo-header {
            display: grid;
            grid-template-columns: auto auto minmax(0, 1fr);
            align-items: center;
            column-gap: 24px;
            row-gap: 12px;
        }
        .pages-demo-header .tour-header-actions { justify-self: end; }
        .pages-faq-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            box-sizing: border-box;
            height: 32px;
            min-height: 32px;
            padding: 0 12px;
            border: 1px solid #e6b83f;
            border-radius: 7px;
            background: #fff3bf;
            color: #704b00;
            font-size: 16px;
            font-weight: 700;
            line-height: 20px;
            text-decoration: none;
            white-space: nowrap;
        }
        .pages-faq-button svg { display: block; flex: none; }
        .pages-faq-button span { display: block; line-height: 1; }
        .pages-faq-button:hover { background: #ffe69a; border-color: #b98512; }
        .pages-faq-button:focus-visible { outline: 2px solid #b98512; outline-offset: 3px; }
        @media (max-width: 760px) {
            main > header.pages-demo-header { grid-template-columns: minmax(0, 1fr) auto; }
            .pages-demo-header .pages-faq-button { grid-column: 2; grid-row: 1; }
            .pages-demo-header .tour-header-actions { grid-column: 1 / -1; grid-row: 2; }
        }
    </style></head>`);
if (/\bth:|localhost:8081/.test(html)) throw new Error('Unresolved server template in static tour');
await writeFile(path.join(target, template), html.replace(/\?v=[a-z0-9]+/g, `?v=${version}`));
}
console.log('Built docs/tour from the frontend sources.');

// Refresh FAQ assets after deployment even when the previous CSS is cached.
const faqPath = path.join(root, 'docs/index.html');
let faq = await readFile(faqPath, 'utf8');
for (const asset of ['faq.css', 'faq.js']) {
    const digest = createHash('sha256').update(await readFile(path.join(root, 'docs', asset))).digest('hex').slice(0, 16);
    const escaped = asset.replace('.', '\\.');
    faq = faq.replace(new RegExp(`(["'])${escaped}(?:\\?v=[a-z0-9]+)?(["'])`, 'g'), `$1${asset}?v=${digest}$2`);
}
await writeFile(faqPath, faq);
