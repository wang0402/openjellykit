// One sheet per category keeps the directory compact and the vector marks sharp at every size.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { scanTools } from './generate-registry.mjs';

const icons = createRequire(import.meta.url)('lucide-react');
const palette = {
  pdf: ['#183F9A', '#DBE6FF'],
  image: ['#8A3766', '#FFDCEE'],
  media: ['#603B9D', '#EBDDFF'],
  code: ['#215D80', '#CDEFFF'],
  data: ['#16634E', '#D5F1DD'],
  text: ['#805120', '#F9E8CC'],
  design: ['#8A3F35', '#FFDED1'],
  calc: ['#645719', '#F4EBBC'],
  security: ['#245567', '#CEEAE9'],
  business: ['#315C36', '#DCEACB'],
  social: ['#823848', '#FFDCE2'],
  files: ['#70552F', '#F3E7D4'],
};
const featured = {
  'pdf/split-pdf': ['#924022', '#FFE4D6'],
  'pdf/compress-pdf': ['#225C46', '#D8EDDF'],
  'pdf/sign-pdf': ['#78591A', '#F7EBBA'],
};
const formats = new Set(
  'avif bmp csv docx flac gif heic html jpg json m4a mov mp3 mp4 odt ogg opus pdf png pptx svg tiff toml tsv wav webm webp xlsx xml yaml'.split(
    ' ',
  ),
);
const rows = readFileSync('src/content/tool-marks.tsv', 'utf8')
  .trim()
  .split('\n')
  .filter((row) => !row.startsWith('#'));
const { tools, errors } = scanTools();
if (errors.length) throw new Error(errors.join('\n'));
const missing = new Set(tools.map((tool) => tool.category + '/' + tool.slug));
const sheets = new Map();
const signatures = new Set();
for (const row of rows) {
  const [id, glyph, markLabel] = row.split('\t');
  const [category, slug] = id.split('/');
  const [input, output] = slug.split('-to-');
  const conversion = formats.has(input) && formats.has(output);
  const label = conversion ? output.toUpperCase() : markLabel;
  const source = conversion ? input.toUpperCase() : '';
  if (!missing.delete(id) || !icons[glyph] || !/^[\w+!/%-]{1,5}$/.test(label))
    throw new Error('Invalid tool mark: ' + row);
  const [ink, paper] = featured[id] ?? palette[category];
  const signature = [ink, glyph, source, label].join('/');
  if (signatures.has(signature)) throw new Error('Repeated tool mark: ' + row);
  signatures.add(signature);
  const drawing = renderToStaticMarkup(createElement(icons[glyph])).replace(
    /^<svg[^>]*>|<\/svg>$/g,
    '',
  );
  const badgeWidth = Math.max(16, label.length * 4.7 + 6);
  const mark = `<symbol id="${slug}" viewBox="0 0 48 48">
  <rect x="4.8" y="4.8" width="37" height="37" rx="9" fill="${ink}" opacity=".24"/>
  <rect x="2" y="2" width="37" height="37" rx="9" fill="${paper}" stroke="${ink}" stroke-width="1.25"/>
  ${source ? `<text x="7" y="11" font-family="monospace" font-size="7.5" font-weight="bold" fill="${ink}">${source}</text>` : ''}
  <g transform="${source ? 'translate(11 13) scale(.8)' : 'translate(8.5 7.5)'}" fill="none" stroke="${ink}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
  <rect x="${47 - badgeWidth}" y="32" width="${badgeWidth}" height="13" rx="4" fill="${ink}" stroke="white" stroke-width="1"/>
  <text x="${47 - badgeWidth / 2}" y="41.4" text-anchor="middle" font-family="monospace" font-size="8" font-weight="700" fill="white">${label}</text>
</symbol>`;
  if (!sheets.has(category)) sheets.set(category, []);
  sheets.get(category).push(mark);
}
if (missing.size) throw new Error('Missing tool marks: ' + [...missing].join(', '));
mkdirSync('public/tool-marks', { recursive: true });
for (const [category, marks] of sheets) {
  writeFileSync(
    'public/tool-marks/' + category + '.svg',
    '<svg xmlns="http://www.w3.org/2000/svg">\n' + marks.join('\n') + '\n</svg>\n',
  );
}
