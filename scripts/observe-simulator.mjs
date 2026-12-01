import assert from 'node:assert/strict';
import {execFileSync, spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {expectedShortcuts} from '../test/expected-shortcuts.mjs';

const [zipArg, sha, sdkArg, scratchArg] = process.argv.slice(2);
assert.ok(scratchArg && /^[a-f0-9]{64}$/.test(sha ?? ''),
  'usage: node scripts/observe-simulator.mjs ZIP SHA256 SDK_ROOT NEW_SCRATCH');
const [zip, sdk, scratch] = [zipArg, sdkArg, scratchArg].map(p => resolve(p));
const pin = '550ab80c69285ecf259bd494a7fff767c14f0c0f';
assert.equal(createHash('sha256').update(await readFile(zip)).digest('hex'), sha);
assert.equal(execFileSync('git', ['-C', sdk, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).trim(), pin);
const name = 'com.ulanzi.opencode.ulanziPlugin';
const sim = join(scratch, 'UlanziDeckSimulator');
const src = join(sdk, 'UlanziDeckSimulator');
await mkdir(scratch);
await mkdir(sim);
await mkdir(join(sim, 'plugins'));
for (const path of ['server', 'static', 'package.json', 'node_modules']) {
  await cp(join(src, path), join(sim, path), {recursive: true});
}
execFileSync('git', ['-C', sdk, 'diff', '--exit-code', pin, '--',
  'UlanziDeckSimulator/server', 'UlanziDeckSimulator/static', 'UlanziDeckSimulator/package.json']);
execFileSync('unzip', ['-q', zip, '-d', join(sim, 'plugins')]);
const app = execFileSync('git', ['-C', sdk, 'show', `${pin}:UlanziDeckSimulator/app.js`], {encoding: 'utf8'});
const edits = [
  ['    clients.addClient(ws);', `    ws.on('message', raw => console.log('OBS_PLUGIN ' + raw.toString()));\n    clients.addClient(ws);`],
  ['server.listen(serverPort,()=>{', `server.listen(0, '127.0.0.1',()=>{\n    console.log('OBS_PORT ' + server.address().port);`],
];
let instrumented = app;
for (const [from, to] of edits) {
  assert.equal(instrumented.split(from).length, 2);
  instrumented = instrumented.replace(from, to);
}
await writeFile(join(sim, 'app.js'), instrumented);
const children = [];
const sockets = [];
const launch = (file, args = []) => {
  const child = spawn(process.execPath, [file, ...args], {cwd: resolve(file, '..'), stdio: ['ignore', 'pipe', 'pipe']});
  children.push(child);
  child.stderr.on('data', buf => process.stderr.write(buf));
  return child;
};
async function until(get, label) {
  for (let i = 0; i < 250; i++) {
    const value = get();
    if (value) return value;
    await delay(20);
  }
  assert.fail(`deadline: ${label}`);
}

const rawFrames = [];
let port;
try {
  const host = launch(join(sim, 'app.js'));
  let partial = '';
  host.stdout.setEncoding('utf8');
  host.stdout.on('data', chunk => {
    partial += chunk;
    const lines = partial.split('\n');
    partial = lines.pop();
    for (const line of lines) {
      if (line.startsWith('OBS_PORT ')) port = Number(line.slice(9));
      if (line.startsWith('OBS_PLUGIN ')) rawFrames.push(JSON.parse(line.slice(11)));
    }
  });
  await until(() => port, 'simulator listen');
  const folder = join(sim, 'plugins', name);
  const manifest = JSON.parse(await readFile(join(folder, 'manifest.json'), 'utf8'));
  const plugin = launch(join(folder, manifest.CodePath), ['127.0.0.1', String(port), 'en']);
  plugin.stdout.resume();
  await until(() => rawFrames.find(x => x.cmd === 'connected' && x.uuid === manifest.UUID), 'plugin registration');
  const {default: WebSocket} = await import(new URL('file://' + join(sim, 'node_modules/ws/index.js')));
  const connect = () => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/deckClient`);
    sockets.push(socket);
    const messages = [];
    socket.on('message', b => messages.push(JSON.parse(b)));
    socket.on('error', e => console.error(e.message));
    return {socket, messages, send: (cmd, data) => socket.send(JSON.stringify({cmd, ...data}))};
  };
  const first = connect();
  const listing = await until(() => first.messages.find(x => x.cmd === 'listUpdated' && x.data?.[name]), 'simulator package discovery');
  const activeKeys = {};
  const actions = listing.data[name].Actions;
  assert.equal(actions.length, 50);
  assert.deepEqual(new Set(actions.map(a => a.UUID)), new Set(Object.keys(expectedShortcuts).map(id => `${manifest.UUID}.${id}`)));
  actions.forEach((actionData, i) => {
    const item = {uuid: actionData.UUID, key: String(i + 1), actionid: String(i + 1), plugin: name, actionData};
    activeKeys[item.key] = item;
    first.send('add', {uuid: item.uuid, key: item.key, actionid: item.actionid});
  });
  first.send('activeKeys', {activeKeys});
  await until(() => Object.values(activeKeys).every(item => rawFrames.some(x =>
    x.cmd === 'add' && x.uuid === item.uuid && x.key === item.key)), '50 routed add responses');
  const disconnected = once(first.socket, 'close');
  first.socket.close();
  await disconnected;
  const second = connect();
  const init = await until(() => second.messages.find(x => x.cmd === 'init'), 'server saved placements');
  assert.deepEqual(init.activeKeys, activeKeys);
  const rows = [];
  assert.equal(rawFrames.filter(x => x.cmd === 'hotkey').length, 0);
  for (const key of Object.keys(activeKeys)) {
    const {uuid, actionid} = init.activeKeys[key];
    const expected = expectedShortcuts[uuid.split('.').at(-1)];
    const start = rawFrames.length;
    second.send('run', {uuid, key, actionid});
    const section = () => rawFrames.slice(start);
    await until(() => section().filter(x => x.cmd === 'hotkey').length >= expected.length, `hotkey frames for ${key}`);
    await delay(250);
    const responses = section().filter(x => x.cmd === 'run');
    assert.equal(responses.length, 1);
    assert.deepEqual([responses[0].uuid, responses[0].key, responses[0].actionid], [uuid, key, actionid]);
    const hotkeys = section().filter(x => x.cmd === 'hotkey');
    assert.ok(hotkeys.every(x => x.uuid === manifest.UUID));
    assert.deepEqual(hotkeys.map(x => x.keylist), expected);
    rows.push({placement: {uuid, key, actionid}, run: responses[0], hotkeys});
  }
  assert.equal(rawFrames.filter(x => x.cmd === 'hotkey').length, 64);
  console.log(JSON.stringify({sha256: sha, sdk: pin, port, mode: 'simulator sockets, no Windows keystrokes', rows}, null, 2));
} finally {
  for (const socket of sockets) socket.terminate();
  await Promise.all(children.map(async child => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, 'exit');
    child.kill();
    await exited;
  }));
}
