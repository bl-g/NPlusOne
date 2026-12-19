import {readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

// Keep the FAQ asset URLs fresh after deployments.
const docs = new URL('../docs/', import.meta.url);
const index = new URL('index.html', docs);
let html = await readFile(index, 'utf8');
for (const asset of ['faq.css', 'faq.js']) {
    const digest = createHash('sha256').update(await readFile(new URL(asset, docs))).digest('hex').slice(0, 16);
    const escaped = asset.replace('.', '\\.');
    html = html.replace(new RegExp('(["\'])' + escaped + '(?:\\?v=[a-z0-9]+)?(["\'])', 'g'), '$1' + asset + '?v=' + digest + '$2');
}
await writeFile(index, html);
console.log('Prepared FAQ for publication.');
