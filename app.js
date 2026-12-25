// renut_nx_ultimate_installer: the page. The player chooses their disc image (lib/xiso.js) or the folder the game was
// extracted to, and the DLC packages if the port takes them; worker.js makes the Switch package from them (the shaders,
// the LZ4-packed files: lib/install.js) and sw.js serves it as a download. Everything game-specific comes from
// game.json and release/manifest.json.
// From rr6-nx-installer's and kameo-nx-installer's app.js (bejeweled3-nx-installer's, ChanseyIsTheBest;
// nfsmw-nx-installer's download flow, StevensND; GPL-3.0).
import { listXiso } from './lib/xiso.js';
import { checkGameFiles, describeProblems, optionalPaths } from './lib/game_check.js';
import { checkUpdate, updateFromPackage } from './lib/update.js';
import { prepareLsfg } from './lib/lsfg.js';  // LSFG's shaders, from the player's own Lossless.dll

const $ = (id) => document.getElementById(id);
const folderInput = $('folder'), isoInput = $('iso'), chosen = $('chosen'), detected = $('detected');
const dlcInput = $('dlc'), dlcFolderInput = $('dlc-folder'), dlcChosen = $('dlc-chosen'), dlcDetected = $('dlc-detected');
const updateInput = $('update'), updateFolderInput = $('update-folder'), updateChosen = $('update-chosen');
const updateDetected = $('update-detected');
const create = $('create'), compileBox = $('compile'), bar = $('bar'), logBox = $('log');
// no-cache (blur-nx-installer, 2026-11-19): the browser asks the server whether its copy is current, so a copy it
// cached (GitHub Pages allows 10 minutes) never meets a newer release
const manifest = fetch('./release/manifest.json', { cache: 'no-cache' }).then((r) => r.json());
const game = fetch('./game.json', { cache: 'no-cache' }).then((r) => r.json());
let entries = null;
let dlc = [];  // [{ path (under dlc/), size, file }]
let update = null;  // blur-nx (2026-11-18): the title update when game.json names one: [{ path (in the update), size, file }]
let busy = false;
let lsfgFiles = null;  // LSFG's shader cache made here: [{ path, data }] or null; lsfgBusy while it is being made
let lsfgBusy = false;
let downloadFrame = null;

// the texts of game.json (trusted: the port's own file, as the page's HTML is)
game.then((g) => {
  document.title = `${g.package} web installer`;
  for (const el of document.querySelectorAll('[data-game]')) el.textContent = g[el.dataset.game];
  for (const el of document.querySelectorAll('[data-text]')) el.innerHTML = g.texts?.[el.dataset.text] || '';
  if ($('dlc-step')) $('dlc-step').hidden = !g.dlc;  // a port's page may leave the DLC step out (blur-nx-installer)
  $('update-step').hidden = !g.update;
  $('lsfg-step').hidden = !g.lsfg;
  for (const el of document.querySelectorAll('[data-update]')) el.textContent = g.update?.[el.dataset.update] || '';
  // the steps' numbers, over the ones this game shows
  let n = 0;
  for (const el of document.querySelectorAll('section:not([hidden]) h2 .n')) el.textContent = `${++n}`;
  $('compile-row').hidden = !g.shaders;
  $('movies-row').hidden = !g.movies;
  $('audio-row').hidden = !g.audio;
  $('reencode-note').hidden = !g.movies && !g.audio;
  if (g.texts?.movies) $('movies-text').innerHTML = g.texts.movies;  // the game's figures, when game.json has them
  if (g.texts?.audio) $('audio-text').innerHTML = g.texts.audio;
  $('leave-out-row').hidden = !g.leave_out;  // ilomilo-nx (2026-11-26): the trial's movie, left out by default
  if (g.leave_out?.text) $('leave-out-text').innerHTML = g.leave_out.text;
  create.textContent = `Create ${g.package}.zip`;
  manifest.then((m) => {
    $('version').textContent = `version ${m.version}`;
    // ssasr-nx-installer (2026-12-02; the user: "installer we will give option for 95% coverage or 99% coverage"): the
    // shader compile's coverage levels (build.coverage, tools/make_release.py --coverage), the first chosen
    const levels = m.builds[0]?.coverage || [];
    $('coverage-row').hidden = !g.shaders || levels.length < 2;
    levels.forEach((c, i) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'coverage';
      input.value = c.name;
      input.checked = i === 0;
      const text = document.createElement('span');
      text.textContent = `${c.name} %: ${c.total.toLocaleString('en')} variants, about ${formatSize(c.card_bytes)} on ` +
                         `the SD card` + (i === 0 ? ' (recommended)' : '');
      label.append(input, text);
      $('coverage-choices').appendChild(label);
    });
  });
});

// the coverage levels only matter with the compile ticked
compileBox.addEventListener('change', () => {
  for (const r of document.querySelectorAll('input[name="coverage"]')) r.disabled = !compileBox.checked;
});

function log(text, error = false) {
  const line = document.createElement('div');
  line.textContent = text;
  if (error) line.className = 'error';
  logBox.appendChild(line);
  logBox.scrollTop = logBox.scrollHeight;
}

// Diagnostico + log copiavel, pra pessoa poder reportar o que deu errado (pedido do usuario, 2026-12-10).
const diag = [`page: ${location.href}`, `browser: ${navigator.userAgent}`];
manifest.then((m) => diag.push(`installer version: ${m.version}`)).catch(() => {});
function note(line) { diag.push(line); }

function copyLog() {
  const parts = ['=== MGSV Recomp — log ===', ...diag, ''];
  if (detected && !detected.hidden && detected.textContent) parts.push(`game: ${detected.textContent}`);
  if (dlcDetected && !dlcDetected.hidden && dlcDetected.textContent) parts.push(`DVD1: ${dlcDetected.textContent}`);
  const lines = [...logBox.querySelectorAll('div')].map((d) => d.textContent);
  if (lines.length) parts.push('', ...lines);
  const text = parts.join('\n');
  navigator.clipboard?.writeText(text).then(
    () => log('Log copied! Paste it into a GitHub issue.'),
    () => { log('Copy the text below and send it in a GitHub issue:'); log(text); });
}

// Pega qualquer erro que viraria um "undefined error" silencioso e mostra (com detalhe) no log.
window.addEventListener('error', (e) => log(`Error: ${e.message || e.error?.message || 'unknown'}` +
  (e.filename ? ` (${e.filename}:${e.lineno})` : ''), true));
window.addEventListener('unhandledrejection', (e) => {
  const r = e.reason;
  log(`Error: ${(r && (r.message || r)) || 'unknown'}${r && r.stack ? '\n' + r.stack : ''}`, true);
});

function formatSize(bytes) {
  return bytes >= 1 << 30 ? `${(bytes / (1 << 30)).toFixed(2)} GB` : `${(bytes / (1 << 20)).toFixed(0)} MB`;
}

async function sha256(blob) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));
  return Array.from(d, (b) => b.toString(16).padStart(2, '0')).join('');
}

function show(state, text, box = detected) {
  box.hidden = false;
  box.className = `detected ${state}`;
  box.textContent = text;
}

let needsUpdate = false;
game.then((g) => { needsUpdate = !!g.update; updateCreate(); });

// 2026-12-20 (GitHub issue 1, "insert disc 1"): the page made a package from DVD2 alone, and the game then asked for
// disc 1. game.json "dlc_required": how many DVD1 install packages the zip needs (MGSV: 4); Create waits for them.
let dlcRequired = 0;
game.then((g) => { dlcRequired = g.dlc ? g.dlc_required || 0 : 0; updateCreate(); });
function updateCreate() {
  const missingDvd1 = dlcRequired > 0 && dlc.length < dlcRequired;
  create.disabled = busy || lsfgBusy || !entries || (needsUpdate && !update) || missingDvd1;
  if (entries && missingDvd1 && !busy)
    show('bad', `DVD1 is missing: choose the two disc images together (DVD1 + DVD2) in step 1. ` +
      `Without DVD1 the game asks for "disc 1". / Falta o DVD1: no passo 1, escolha as duas imagens de disco juntas ` +
      `(DVD1 + DVD2), segurando Ctrl.`, dlcDetected);
}

// list: [{ path (in the game), size, file, offset (in a disc image) }]
async function choose(list, what) {
  entries = null;
  updateCreate();
  const g = await game;
  const total = list.reduce((n, e) => n + e.size, 0);
  chosen.textContent = `${what}: ${list.length} files, ${formatSize(total)}`;
  const xex = list.find((e) => e.path.toLowerCase() === 'default.xex');
  if (!xex) {
    show('bad', 'No default.xex: choose the folder the game disc was extracted to, or the disc image.');
    return;
  }
  show('', 'Checking default.xex...');
  const blob = xex.offset === undefined ? xex.file : xex.file.slice(xex.offset, xex.offset + xex.size);
  const hash = await sha256(blob);
  const build = (await manifest).builds.find((b) => b.xex_sha256 === hash);
  if (!build) {
    note(`default.xex NOT supported: ${hash}`);
    const hint = (await manifest).hints?.find((h) => h.sha256 === hash);
    if (hint) {
      log(`Default.xex: ${hint.message} SHA-256: ${hash}`, true);
      show('bad', `${hint.message} (SHA-256: ${hash})`);
      return;
    }
    log(`Default.xex is a different version. SHA-256: ${hash}`, true);
    show('bad', `Your Default.xex is a different version/region than this release supports. ` +
      `Make sure you picked DVD2 (the play disc, with the master/ folder), not DVD1 (the install disc). ` +
      `See "Problems?" at the bottom of the page. Your game's SHA-256: ${hash}`);
    return;
  }
  // 2026-11-18: every file of the copy the release was made from (the build's "game_files"), with its size: a copy with
  // default.xex and little else (or a file cut short) is refused here, with what is missing named (lib/game_check.js).
  const problems = describeProblems(checkGameFiles(list, build.game_files, optionalPaths(g)));
  if (problems) {
    show('bad', problems);
    return;
  }
  const missing = (g.needs || []).filter((p) => !list.some((e) => new RegExp(`^(?:${p})$`, 'i').test(e.path)));
  if (missing.length) {
    show('bad', `Files are missing (${missing.map((p) => p.replace(/\\/g, '')).join(', ')}): choose the whole extracted game.`);
    return;
  }
  note(`default.xex OK: ${hash} (${build.edition})`);
  show('good', `${g.title} (${build.edition}), supported.`);
  entries = list;
  updateCreate();
}

// Combined flow (the user's ask, 2026-12-10): pick BOTH disc images; the installer finds the play disc (DVD2, whose
// Default.xex matches a build) for the game and takes the install packages from the other disc(s) (DVD1) as the DLC,
// so the player need not know which disc is which or where the packages live.
async function chooseDiscs(files) {
  entries = null; dlc = []; updateCreate();
  const g = await game;
  show('', `Reading ${files.length} disc image${files.length === 1 ? '' : 's'}...`);
  const discs = [];
  for (const file of files) {
    const read = async (o, l) => new Uint8Array(await file.slice(o, o + l).arrayBuffer());
    let listing = null;
    try { listing = await listXiso(read, file.size); } catch (error) { /* not a disc image */ }
    if (!listing) { show('bad', `${file.name} is not an Xbox 360 disc image.`); return; }
    const xex = listing.find((e) => e.path.toLowerCase() === 'default.xex');
    const xexHash = xex ? await sha256(file.slice(xex.offset, xex.offset + xex.size)) : '';
    discs.push({ file, listing, xexHash });
  }
  const m = await manifest;
  const gameDisc = discs.find((d) => d.xexHash && m.builds.find((b) => b.xex_sha256 === d.xexHash));
  if (!gameDisc) {
    const hint = m.hints?.find((h) => discs.some((d) => d.xexHash === h.sha256));
    note(`discs, no supported DVD2. hashes: ${discs.map((d) => d.xexHash || '?').join(', ')}`);
    show('bad', hint ? hint.message :
      `None of these disc images is the supported game (DVD2). Default.xex: ${discs.map((d) => d.xexHash || '?').join(', ')}`);
    return;
  }
  // the play disc = the game
  await choose(gameDisc.listing.map((f) => ({ path: f.path, size: f.size, file: gameDisc.file, offset: f.offset })),
               gameDisc.file.name);
  if (!entries) return;  // choose() rejected it (e.g. missing master/)
  // the other disc(s) = the DLC install packages (chooseDlc keeps only the real Xbox 360 packages, by magic)
  if (g.dlc) {
    const pkgs = [];
    for (const d of discs) {
      if (d === gameDisc) continue;
      for (const f of d.listing)
        if (f.size >= 0x1000) pkgs.push({ path: f.path.split(/[\\/]/).pop(), size: f.size, file: d.file, offset: f.offset });
    }
    await chooseDlc(pkgs);
  }
}

// The DLC: Xbox 360 packages ("LIVE", "PIRS" or "CON "), copied whole to switch/<package>/dlc/; the game installs them.
async function chooseDlc(list) {
  dlc = [];
  const g = await game;
  if (!list.length) {
    dlcChosen.textContent = 'None.';
    dlcDetected.hidden = true;
    return;
  }
  const kept = [];
  let skipped = 0;
  for (const e of list) {
    const at = e.offset || 0;  // a package inside a disc image starts at its offset (the combined DVD1+DVD2 flow)
    const magic = String.fromCharCode(...new Uint8Array(await e.file.slice(at, at + 4).arrayBuffer()));
    if (e.size >= 0x1000 && (magic === 'LIVE' || magic === 'PIRS' || magic === 'CON ')) kept.push(e);
    else skipped++;
  }
  const total = kept.reduce((n, e) => n + e.size, 0);
  dlcChosen.textContent = `${kept.length} package${kept.length === 1 ? '' : 's'}, ${formatSize(total)}` +
    (skipped ? ` (${skipped} other file${skipped === 1 ? '' : 's'} left out)` : '');
  if (!kept.length) {
    show('bad', 'None of these is an Xbox 360 package.', dlcDetected);
    return;
  }
  show('good', `DVD1: ${kept.length} install package${kept.length === 1 ? '' : 's'} found (they go to switch/${g.package}/dlc/). / ` +
    `DVD1: ${kept.length} pacote${kept.length === 1 ? '' : 's'} de instalação.`, dlcDetected);
  dlc = kept;
  updateCreate();
}

// blur-nx (2026-11-18): the title update (game.json "update"), as the Xbox 360 package the player has (lib/stfs.js reads
// it here) or the folder it was extracted to; checked against the release's (lib/update.js). Its default.xexp goes to
// game_root/, its other files to update/.
const readerOf = (file) => async (offset, length) => new Uint8Array(await file.slice(offset, offset + length).arrayBuffer());
const readable = (list) => list.map((e) => ({ ...e, read: readerOf(e.file) }));

// The files of a package, as Blobs the worker can take; null when the file is not an Xbox 360 package.
async function packageFiles(file) {
  const pkg = await updateFromPackage(readerOf(file), file.size);
  if (!pkg) return null;
  const out = [];
  for (const f of pkg.files) out.push({ path: f.path, size: f.size, file: new Blob([await f.read(0, f.size)]) });
  return out;
}

async function chooseUpdate(list, what) {
  update = null;
  updateCreate();
  const g = await game;
  const title = g.update?.title || 'the title update';
  const total = list.reduce((n, e) => n + e.size, 0);
  updateChosen.textContent = `${what}: ${list.length} file${list.length === 1 ? '' : 's'}, ${formatSize(total)}`;
  show('', 'Checking the update...', updateDetected);
  let problem = 'This release takes no title update.';
  for (const b of (await manifest).builds.filter((x) => x.update)) {
    problem = await checkUpdate(b, readable(list), title);
    if (!problem) break;
  }
  if (problem) {
    show('bad', problem, updateDetected);
    return;
  }
  show('good', `${title[0].toUpperCase()}${title.slice(1)}, supported: its default.xexp goes to switch/${g.package}/game_root/, ` +
       `its other files to switch/${g.package}/update/.`, updateDetected);
  update = list;
  updateCreate();
}

updateInput.addEventListener('change', async (event) => {
  const [file] = event.target.files;
  event.target.value = '';
  if (!file) return;
  try {
    const files = await packageFiles(file);
    if (!files) {
      updateChosen.textContent = file.name;
      show('bad', `${file.name} is not an Xbox 360 package: choose the update's own file (a LIVE package, named like TU_...).`,
           updateDetected);
      return;
    }
    await chooseUpdate(files, file.name);
  } catch (error) {
    show('bad', `${file.name}: ${error.message}`, updateDetected);
  }
});

updateFolderInput.addEventListener('change', async (event) => {
  const files = [...event.target.files];
  event.target.value = '';
  if (!files.length) return;
  const top = files[0].webkitRelativePath.split('/')[0];
  try {
    // an extracted update: its files from the folder that holds default.xexp (the chosen one or one inside it)
    const xexp = files.find((f) => /(^|\/)default\.xexp$/i.test(f.webkitRelativePath));
    if (xexp) {
      const base = xexp.webkitRelativePath.slice(0, -'default.xexp'.length);
      const inside = files.filter((f) => f.webkitRelativePath.startsWith(base));
      await chooseUpdate(inside.map((file) => ({ path: file.webkitRelativePath.slice(base.length), size: file.size, file })), top);
      return;
    }
    // a folder with the package in it (as the console keeps it): the first package of the folder that is the update
    for (const f of files.filter((x) => x.size >= 0x1000).slice(0, 64)) {
      const inside = await packageFiles(f);
      if (inside && inside.some((x) => x.path.toLowerCase() === 'default.xexp')) {
        await chooseUpdate(inside, `${top}: ${f.name}`);
        return;
      }
    }
    updateChosen.textContent = `${top}: ${files.length} files`;
    show('bad', 'No default.xexp and no update package in this folder.', updateDetected);
  } catch (error) {
    show('bad', `${top}: ${error.message}`, updateDetected);
  }
});

dlcInput?.addEventListener('change', async (event) => {
  const files = [...event.target.files];
  event.target.value = '';
  await chooseDlc(files.map((file) => ({ path: file.name, size: file.size, file })));
});

dlcFolderInput?.addEventListener('change', async (event) => {
  const files = [...event.target.files];
  event.target.value = '';
  // the paths inside the chosen folder (its own name dropped): the game walks into subfolders of dlc/
  await chooseDlc(files.map((file) => ({ path: file.webkitRelativePath.split('/').slice(1).join('/'), size: file.size, file })));
});

$('discs')?.addEventListener('change', async (event) => {
  const files = [...event.target.files];
  event.target.value = '';
  if (files.length) await chooseDiscs(files);
});

folderInput?.addEventListener('change', async (event) => {
  const files = [...event.target.files];
  event.target.value = '';
  if (!files.length) return;
  // the paths inside the chosen folder (its own name dropped)
  await choose(files.map((file) => ({ path: file.webkitRelativePath.split('/').slice(1).join('/'), size: file.size, file })),
               files[0].webkitRelativePath.split('/')[0]);
});

isoInput.addEventListener('change', async (event) => {
  const [file] = event.target.files;
  event.target.value = '';
  if (!file) return;
  const read = async (offset, length) => new Uint8Array(await file.slice(offset, offset + length).arrayBuffer());
  try {
    const files = await listXiso(read, file.size);
    if (!files) {
      entries = null;
      updateCreate();
      show('bad', `${file.name} is not an Xbox 360 disc image.`);
      return;
    }
    await choose(files.map((f) => ({ path: f.path, size: f.size, file, offset: f.offset })), file.name);
  } catch (error) {
    log(`Error reading the disc image: ${error?.message || error}${error?.stack ? '\n' + error.stack : ''}`, true);
    show('bad', `Error reading the image: ${error?.message || error}`);
  }
});

// The player's Lossless.dll, made into LSFG's shader cache here (lib/lsfg.js); the cache goes into the zip, the DLL nowhere.
const lsfgState = $('lsfg-state'), lsfgRemove = $('lsfg-remove');
function showLsfg(state, text) {
  window.lsfgFiles = lsfgFiles;  // update_only.js puts them in the update's zip too
  if ($('update-only')) $('update-only').disabled = lsfgBusy;
  lsfgState.className = `chosen ${state}`;
  lsfgState.textContent = text;
  lsfgRemove.hidden = !lsfgFiles;
}
$('dll').addEventListener('change', async (event) => {
  const [file] = event.target.files;
  event.target.value = '';
  if (!file || lsfgBusy) return;
  lsfgFiles = null;
  lsfgBusy = true;
  updateCreate();
  const began = performance.now();
  showLsfg('', 'Making the Performance shaders...');
  try {
    const files = await prepareLsfg(file, (mode) =>
      showLsfg('', `Making the ${mode === 'performance' ? 'Performance' : 'Quality'} shaders...`));
    lsfgFiles = files;
    const bytes = files.reduce((n, f) => n + f.data.length, 0);
    showLsfg('good', `Added: ${files.length} shaders, ${(bytes / 1024).toFixed(0)} KB, made in ` +
             `${Math.round((performance.now() - began) / 1000)} s. Keep the config folder of the zip when you copy it. / ` +
             `Pronto: copie também a pasta config do zip.`);
  } catch (error) {
    const known = { notDll: `${file.name} is not a Windows DLL: choose Lossless.dll itself.`,
                    missing: 'The shader maker (wasm/lsfgprep-bundle.js) could not be loaded.' };
    showLsfg('bad', known[error.message] || `Could not make the shaders from ${file.name}: ${error.message}`);
  } finally {
    lsfgBusy = false;
    if ($('update-only')) $('update-only').disabled = false;
    updateCreate();
  }
});
lsfgRemove.addEventListener('click', () => {
  lsfgFiles = null;
  showLsfg('', 'Not added. The game works without it.');
});

// The zip is served by sw.js as a normal browser download, streamed while it is being made.
async function downloadHelper() {
  if (!('serviceWorker' in navigator)) throw new Error('this browser cannot stream a download (no service workers)');
  await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
  const registration = await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) {
    const claimed = new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    registration.active.postMessage({ type: 'claim' });
    await claimed;
  }
  return navigator.serviceWorker.controller;
}
const helper = downloadHelper();
helper.catch(() => {});

// 2026-12-20 (players: "it does not download right"): where the browser can write a file itself (Chrome and Edge on a
// computer: showSaveFilePicker), the zip goes straight into the file the player picks, with no service-worker download
// in between (that one stops when the browser puts the page or its worker to sleep). Other browsers: as before.
async function pickZipFile(name) {
  if (!window.showSaveFilePicker || window.matchMedia?.('(pointer: coarse)').matches) return null;
  try {
    const handle = await window.showSaveFilePicker({ suggestedName: name,
      types: [{ description: 'Zip', accept: { 'application/zip': ['.zip'] } }] });
    return await handle.createWritable();
  } catch (error) {
    if (error?.name === 'AbortError') return 'cancelled';
    return null;  // not allowed here: the download as before
  }
}
// The zip into the picked file: one chunk asked at a time, each written before the next is asked (memory stays small).
function pumpToFile(port, file, failed) {
  let chain = Promise.resolve();
  let ended;
  const closed = new Promise((resolve) => (ended = resolve));  // the file closed (or given up): its data is on the disk
  port.onmessage = ({ data }) => {
    chain = chain.then(async () => {
      if (data.type === 'chunk') {
        await file.write(new Uint8Array(data.buffer));
        port.postMessage({ type: 'pull' });
      } else if (data.type === 'end') {
        await file.close();
        ended();
      } else if (data.type === 'error') {
        await file.abort?.();
        ended();
      }
    }).catch((error) => { failed(error); ended(); port.postMessage({ type: 'cancel' }); });
  };
  for (let i = 0; i < 4; i++) port.postMessage({ type: 'pull' });
  return () => closed;
}
let wakeLock = null;
async function stayAwake(on) {
  try {
    if (on && navigator.wakeLock) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on) { await wakeLock?.release(); wakeLock = null; }
  } catch (error) { /* not offered here: the page's note asks to keep the computer awake */ }
}

create.addEventListener('click', async () => {
  if (!entries || busy || (needsUpdate && !update)) return;
  const zipName = `${(await game).package}.zip`;
  const file = await pickZipFile(zipName);  // (first: the file picker needs the click's user activation)
  if (file === 'cancelled') return;
  let controller = null;
  if (!file) {
    try {
      controller = await helper;
    } catch (error) {
      log(`Error: ${error?.message || error}. Use Chrome or Edge on a computer, not a private window. / ` +
          'Use o Chrome ou o Edge num computador, fora da janela anônima.', true);
      return;
    }
  }
  let written = null;
  stayAwake(true);
  busy = true;
  create.disabled = true;
  bar.hidden = false;
  bar.value = 0;
  logBox.textContent = '';
  const channel = new MessageChannel();
  const keepAlive = setInterval(() => controller?.postMessage({ type: 'ping' }), 10000);
  const worker = new Worker('./worker.js', { type: 'module' });
  const finish = () => {
    clearInterval(keepAlive);
    worker.terminate();
    stayAwake(false);
    busy = false;
    updateCreate();
  };
  worker.onmessage = async ({ data }) => {
    if (data.type === 'log') {
      log(data.text);
    } else if (data.type === 'progress') {
      bar.value = data.fraction;
    } else if (data.type === 'start' && file) {
      written = pumpToFile(channel.port2, file, (error) =>
        log(`Error writing the zip: ${error?.message || error}. Is the drive full? / O disco está cheio?`, true));
      log(`Writing ${zipName}, about ${formatSize(data.estimate)}. Keep this page open until it says Finished.`);
    } else if (data.type === 'start') {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const ack = new MessageChannel();
      const registered = new Promise((resolve) => (ack.port1.onmessage = resolve));
      controller.postMessage({ type: 'download', id, filename: zipName, size: null }, [channel.port2, ack.port2]);
      await registered;
      // a hidden frame opens the download: its request is a navigation, which always reaches the service worker
      downloadFrame?.remove();
      downloadFrame = document.createElement('iframe');
      downloadFrame.hidden = true;
      downloadFrame.src = `./download/${id}/${zipName}`;
      document.body.appendChild(downloadFrame);
      log(`Download started: ${zipName}, about ${formatSize(data.estimate)}. Keep this page open until it finishes.`);
    } else if (data.type === 'done') {
      if (written) await written();  // the last chunks reach the file first
      bar.value = 1;
      log(`Finished in ${data.seconds} s: ${zipName} is ${formatSize(data.size)}.`);
      finish();
    } else if (data.type === 'error') {
      log(`Error: ${data.message || JSON.stringify(data)}`, true);
      if (data.stack) log(data.stack, true);
      finish();
    }
  };
  worker.onerror = (event) => {
    log(`Error: ${event.message || 'worker failed'}` + (event.filename ? ` (${event.filename}:${event.lineno})` : ''), true);
    finish();
  };
  // 2026-11-23: the re-encodes the page offers (game.json "movies", "audio"; vivapinata-nx-installer's, the user there:
  // "Make sure you give option for user not to rencode as well")
  const options = { movies: !!$('movies')?.checked, audio: !!$('audio')?.checked,
                    leave_out: $('leave-out') ? $('leave-out').checked : true,
                    coverage: document.querySelector('input[name="coverage"]:checked')?.value };
  worker.postMessage({ entries, dlc, update: update || [], compile: compileBox.checked, options, lsfg: lsfgFiles || [], port: channel.port1 },
                     [channel.port1]);
});

$('copy-log')?.addEventListener('click', copyLog);
