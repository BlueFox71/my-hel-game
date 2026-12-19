// Copie les polices du jeu (Cinzel, Inter — licence SIL OFL 1.1) dans fonts/,
// pour que la version installée s'affiche correctement sans connexion internet.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'fonts');
fs.mkdirSync(out, { recursive: true });
const RANGES = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF'
};
const FONTS = [['cinzel', 'Cinzel', [700, 900]], ['inter', 'Inter', [400, 600, 700]]];
let css = '/* Polices embarquées (SIL Open Font License 1.1) — voir fonts/OFL.txt */\n';
for (const [pkg, family, weights] of FONTS) for (const w of weights) for (const sub of Object.keys(RANGES)) {
  const f = `${pkg}-${sub}-${w}-normal.woff2`;
  fs.copyFileSync(require.resolve(`@fontsource/${pkg}/files/${f}`), path.join(out, f));
  css += `@font-face{font-family:'${family}';font-style:normal;font-display:swap;font-weight:${w};src:url(${f}) format('woff2');unicode-range:${RANGES[sub]}}\n`;
}
fs.writeFileSync(path.join(out, 'fonts.css'), css);
const lic = path.join(path.dirname(require.resolve('@fontsource/inter/package.json')), 'LICENSE');
if (fs.existsSync(lic)) fs.copyFileSync(lic, path.join(out, 'OFL.txt'));
console.log('polices copiées dans fonts/');
