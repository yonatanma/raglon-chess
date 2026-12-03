// Records the Thinking Lab narration with ElevenLabs, using the same voice and settings as Raglon Chess.
// Run by .github/workflows/thinking-lab-voice.yml.   node thinking-lab/gen-audio.mjs he   (or he,en; add --dry to count only)
// Output: thinking-lab/audio/<lang>/<hash>.mp3 + audio/manifest.json. Existing clips are skipped.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)), repo = path.join(dir, '..');
const args = process.argv.slice(2), dry = args.includes('--dry');
const langs = (args.find(a => !a.startsWith('--')) || 'he').split(',');
const readJson = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
const chess = readJson(path.join(repo, 'audio', 'voice.json'));
const KEY = process.env.ELEVENLABS_API_KEY, MODEL = process.env.ELEVEN_MODEL || 'eleven_v3';
const VOICE = (process.env.ELEVEN_VOICE_ID || '').trim() || (chess && chess.settings && chess.settings.provider === 'elevenlabs' ? chess.settings.voice : '');
const lex = Object.entries(readJson(path.join(repo, 'scripts', 'lexicon.json')) || {}).filter(([k]) => !k.startsWith('_')).sort((a, b) => b[0].length - a[0].length);
const spoken = (t, l) => l !== 'he' ? t : lex.reduce((s, [w, r]) => s.replace(new RegExp(`(?<![\\u0590-\\u05FF])${w}(?![\\u0590-\\u05FF])`, 'g'), r), t);
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['content.js', 'content2.js']) if (fs.existsSync(path.join(dir, f))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
const SPOKEN = new Set(['prompt', 'what', 'talk', 'rule', 'hint', 't', 'intro', 'wrong', 'done', 'freeIntro', 'freeDone', 'build', 'shown']);
const texts = Object.fromEntries(langs.map(l => [l, new Set()]));
const isR = o => o && typeof o === 'object' && typeof o.he === 'string' && typeof o.en === 'string';
(function walk(o, key, all) {
  if (isR(o)) { if (all || SPOKEN.has(key)) langs.forEach(l => o[l] && texts[l].add(o[l])); return; }
  if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k], Array.isArray(o) ? key : k, all || k === 'voice');
})(ctx.window.CONTENT, '', false);
const hash = s => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return ('0000000' + x.toString(16)).slice(-8); };
const todo = []; let chars = 0;
for (const l of langs) for (const tx of texts[l]) { const f = path.join(dir, 'audio', l, hash(tx) + '.mp3'); if (!fs.existsSync(f)) { todo.push([l, tx, f]); chars += tx.length; } }
console.log(`${langs.map(l => l + ': ' + texts[l].size + ' phrases').join(', ')} | to record: ${todo.length} clips, ${chars} characters | model ${MODEL} | voice ${VOICE || '(none)'}`);
if (dry) process.exit(0);
const fail = m => { console.error(m); process.exit(1); };
if (!KEY) fail('Missing the ELEVENLABS_API_KEY secret.');
if (!/^[A-Za-z0-9]{10,40}$/.test(VOICE)) fail('No valid voice ID (ELEVEN_VOICE_ID, or audio/voice.json of the chess app).');
let sendLang = true, next = 0, made = 0;
async function record([l, tx, f]) {
  const call = () => fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_64`, {
    method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg' },
    body: JSON.stringify({ text: spoken(tx, l), model_id: MODEL, ...(sendLang ? { language_code: l } : {}), voice_settings: { stability: 0.5 } }) });
  for (let attempt = 0; attempt < 5; attempt++) {
    const r = await call();
    if (r.ok) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); return; }
    const msg = (await r.text()).slice(0, 400);
    if (r.status === 400 && sendLang && /language/i.test(msg)) { sendLang = false; continue; }
    if (r.status === 429 || r.status >= 500) { await new Promise(z => setTimeout(z, 2500 * (attempt + 1))); continue; }
    fail(`ElevenLabs answered ${r.status}: ${msg}`);
  }
  fail('ElevenLabs kept refusing. Try again later.');
}
async function worker() { while (next < todo.length) { await record(todo[next++]); made++; if (made % 10 === 0 || made === todo.length) console.log(`recorded ${made}/${todo.length}`); } }
await Promise.all(Array.from({ length: 3 }, worker));
const files = {};
for (const l of fs.existsSync(path.join(dir, 'audio')) ? fs.readdirSync(path.join(dir, 'audio')) : []) {
  const d = path.join(dir, 'audio', l); if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d)) if (f.endsWith('.mp3')) files[l + '/' + f.slice(0, -4)] = 1;
}
fs.mkdirSync(path.join(dir, 'audio'), { recursive: true });
fs.writeFileSync(path.join(dir, 'audio', 'manifest.json'), JSON.stringify({ model: MODEL, voice: VOICE, files }));
console.log(`manifest: ${Object.keys(files).length} clips · recorded ${made} now (${chars} characters)`);
