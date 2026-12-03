// Diagnostic contact sheets only; originals and shipped derivatives are untouched.
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
await mkdir('artifacts/photo-review', { recursive: true });
for (const entry of await readdir('public/buildings', { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const id = entry.name;
  const files = (await readdir(`public/buildings/${id}`)).filter(f => f.endsWith('.jpg')).sort();
  if (!files.length) continue;
  const cols = 4, width = 240, height = 205;
  const layers = [];
  for (const [i, file] of files.entries()) {
    const left = i % cols * width, top = Math.floor(i / cols) * height;
    layers.push({ input: await sharp(`public/buildings/${id}/${file}`).resize(width,180,{fit:'inside'}).toBuffer(), left, top });
    layers.push({ input: Buffer.from(`<svg width="240" height="25"><text x="6" y="18" font-size="13">${file.replace(/-1600.jpg$/, '')}</text></svg>`), left, top:top+180 });
  }
  await sharp({create:{width:cols*width,height:Math.ceil(files.length/cols)*height,channels:3,background:'#ffffff'}}).composite(layers).png().toFile(`artifacts/photo-review/${id}.png`);
}
