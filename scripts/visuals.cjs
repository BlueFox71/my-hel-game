// Fabrique les visuels : build/icon.png (icône de l'exe, depuis la planche du Templier)
// et build/screenshot.png (capture du jeu). Lancer : npx electron scripts/visuals.cjs
const { app, BrowserWindow, nativeImage } = require('electron');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'build');
app.whenReady().then(async () => {
  fs.mkdirSync(out, { recursive: true });
  const src = nativeImage.createFromPath(path.join(root, 'Icone', 'Grille d’icônes paladines enflammées.png'));
  const { width, height } = src.getSize(); console.log('planche', width, height);
  const k = width / 1448; // coordonnées relevées sur un affichage de 1448 px de large
  const ic = src.crop({ x: Math.round(742 * k), y: Math.round(508 * k), width: Math.round(330 * k), height: Math.round(334 * k) }).resize({ width: 256, height: 256, quality: 'best' });
  fs.writeFileSync(path.join(out, 'icon.png'), ic.toPNG());
  const win = new BrowserWindow({ width: 1600, height: 900, show: false, useContentSize: true, webPreferences: { offscreen: false } });
  await win.loadFile(path.join(root, 'index.html'));
  await new Promise(r => setTimeout(r, 2500));
  await win.webContents.executeJavaScript("document.querySelector('.mode')?.click(); document.getElementById('dlg')?.close?.(); 1");
  await new Promise(r => setTimeout(r, 1500));
  const tabs = [['classes', 'screenshot'], ['raid', 'screenshot-2'], ['races', 'screenshot-3']];
  for (const [tab, name] of tabs) {
    await win.webContents.executeJavaScript("document.querySelector('[data-tab=" + tab + "]').click(); window.scrollTo(0,0); 1");
    await new Promise(r => setTimeout(r, 1500));
    fs.writeFileSync(path.join(out, name + '.png'), (await win.webContents.capturePage()).toPNG());
  }
  console.log('ok');
  app.quit();
});
