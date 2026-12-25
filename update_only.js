// mgsv-nx (2026-12-15): "Already installed?" - the update alone, for players who already made a package with an
// earlier version. Only the port's own release files (the program, the shaders, the settings), checked against the
// manifest's SHA-256 and zipped under switch/<package>/ in this browser; no game file is read or needed: the game_root
// already on the SD card stays as it is.
import { ZipWriter } from './lib/zip.js';

const $ = (id) => document.getElementById(id);
const button = $('update-only'), status = $('update-only-status');

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function fetchChecked(names, hash, label) {
  const parts = [];
  for (const name of [].concat(names)) {
    const url = /^https?:\/\//i.test(name) ? name : `./release/${name}`;
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${label}: download failed (${response.status})`);
    parts.push(new Uint8Array(await response.arrayBuffer()));
  }
  const size = parts.reduce((n, p) => n + p.length, 0);
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const p of parts) { bytes.set(p, at); at += p.length; }
  if (hash && hex(await crypto.subtle.digest('SHA-256', bytes)) !== hash) {
    throw new Error(`${label}: the downloaded file is not the expected one, try again`);
  }
  return bytes;
}

button?.addEventListener('click', async () => {
  button.disabled = true;
  try {
    const [game, manifest] = await Promise.all([
      fetch('./game.json', { cache: 'no-cache' }).then((r) => r.json()),
      fetch('./release/manifest.json', { cache: 'no-cache' }).then((r) => r.json()),
    ]);
    const build = manifest.builds[0];
    const root = `switch/${game.package}`;
    status.textContent = 'Downloading the program (about 200 MB)...';
    const files = [[`${root}/${game.nro}`, await fetchChecked(build.nro, build.nro_sha256, game.nro)]];
    for (const f of build.files || []) {
      status.textContent = `Downloading ${f.path}...`;
      files.push([`${root}/${f.path}`, await fetchChecked(f.source, f.sha256, f.path)]);
    }
    for (const f of window.lsfgFiles || []) {  // frame generation's files, when the player made them on this page
      files.push([`config/lsfg/Cache/Deko3D/${f.path.slice('lsfg/Cache/'.length)}`, f.data]);
    }
    status.textContent = 'Making the zip...';
    const chunks = [];
    const zip = new ZipWriter({ write: async (b) => { chunks.push(b.slice()); }, close: async () => {} });
    for (const [path, bytes] of files) await zip.addBytes(path, bytes);
    await zip.finish();
    const blob = new Blob(chunks, { type: 'application/zip' });
    const name = `${game.package}-update-${manifest.version}.zip`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    status.textContent = `Done: ${name} (${Math.round(blob.size / 1048576)} MB). Extract it to the root of the SD card and replace the files.`;
  } catch (error) {
    status.textContent = `Error: ${error?.message || error}`;
  } finally {
    button.disabled = false;
  }
});
