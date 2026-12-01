import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';
import {expectedShortcuts} from './expected-shortcuts.mjs';

const folder = resolve(process.env.TEST_PLUGIN || 'plugin/com.ulanzi.opencode.ulanziPlugin');
const manifest = JSON.parse(await readFile(resolve(folder, 'manifest.json')));
const uuid = 'com.ulanzi.ulanzistudio.opencode';
const wsPath = resolve(folder, 'node_modules/ws/index.js');
const {default: {WebSocketServer}} = await import(pathToFileURL(wsPath));
const faultPath = resolve(dirname(fileURLToPath(import.meta.url)), 'fault.cjs');
const event = (cmd, name) => ({cmd, uuid: `${uuid}.${name}`, key: '1', actionid: 'a'});

async function until(check) {
  for (let i = 0; i < 200; i++) {
    if (check()) return;
    await delay(10);
  }
  assert.fail('observation deadline exceeded');
}

async function fixture(t, mode, faultKey = 'Ctrl+X') {
  const server = new WebSocketServer({host: '127.0.0.1', port: 0});
  await once(server, 'listening');
  const frames = [];
  const clientPromise = once(server, 'connection').then(([socket]) => {
    socket.on('message', raw => frames.push(JSON.parse(raw)));
    return socket;
  });
  const child = spawn(process.execPath, [...(mode ? ['--require', faultPath] : []),
    resolve(folder, manifest.CodePath), '127.0.0.1', String(server.address().port)], {
    cwd: folder,
    env: {...process.env, TEST_FAULT: mode ?? '', TEST_FAULT_KEY: faultKey, TEST_WS_PATH: wsPath},
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  let stderr = '';
  child.stderr.on('data', raw => { stderr += raw; });
  t.after(async () => {
    for (const socket of server.clients) socket.terminate();
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
    await new Promise(resolve => server.close(resolve));
  });
  await until(() => frames.some(m => m.cmd === 'connected' && m.uuid === uuid));
  const socket = await clientPromise;
  return {socket, send(msg) {socket.send(JSON.stringify(msg));},
    keys() {return frames.filter(m => m.cmd === 'hotkey').map(m => m.keylist);},
    stderr: () => stderr, child};
}

test('manifest, OS/controllers, assets and four version fields match the release', async () => {
  assert.equal(manifest.UUID, uuid);
  assert.deepEqual(manifest.OS, [{Platform: 'windows', MinimumVersion: '10'}]);
  assert.deepEqual(manifest.Actions.map(a => a.UUID), Object.keys(expectedShortcuts).map(key => `${uuid}.${key}`));
  const runtime = JSON.parse(await readFile(resolve(folder, 'package.json')));
  const lock = JSON.parse(await readFile(resolve(folder, 'package-lock.json')));
  const versions = [manifest.Version, runtime.version, lock.version, lock.packages[''].version];
  assert.deepEqual(versions, Array(4).fill('0.6.0'));
  for (const action of manifest.Actions) {
    assert.deepEqual(action.Controllers, ['Keypad']);
    assert.deepEqual(action.Devices, ['D200H']);
    for (const image of [manifest.Icon, action.Icon, action.States[0].Image]) {
      assert.match(await readFile(resolve(folder, image), 'utf8'), /^<svg /);
    }
  }
});

test('actual entrypoint emits exactly the ordered single or double keys per action', async t => {
  const f = await fixture(t);
  for (const message of [event('add', 'sessions'), event('keydown', 'models'),
    event('keyup', 'agents'), event('run', 'unknown'), event('run', 'findInSession'),
    event('run', 'previousChildSession'), event('run', 'nextChildSession'),
    event('run', 'pinSession'), event('run', 'tabHistoryForward'), {cmd: 'run'}]) f.send(message);
  await delay(170);
  assert.deepEqual(f.keys(), []);
  const expected = [];
  for (const [name, sequence] of Object.entries(expectedShortcuts)) {
    f.send(event('run', name));
    if (sequence.length > 1) f.send(event('run', name === 'agents' ? 'latestMessage' : 'agents'));
    expected.push(...sequence);
    await until(() => f.keys().length >= expected.length);
    await delay(160);
    assert.deepEqual(f.keys(), expected);
  }
});

for (const [mode, reason] of Object.entries({
  callback: 'send-error', exception: 'send-exception', timeout: 'send-timeout', sdk: 'sdk-error',
})) {
  test(`${mode} gives observed deliberate cancellation and recovery`, async t => {
    const f = await fixture(t, mode);
    f.send(event('run', 'sessions'));
    await until(() => f.stderr().includes(`shortcut-cancel leader ${reason}`));
    assert.match(f.stderr(), new RegExp(`fault-injected ${mode}`));
    await delay(mode === 'timeout' ? 400 : 170);
    assert.equal(f.child.exitCode, null);
    assert.equal(f.child.signalCode, null);
    const first = mode === 'sdk' ? ['Ctrl+X'] : [];
    assert.deepEqual(f.keys(), first);
    f.send(event('run', 'models'));
    await until(() => f.keys().length >= first.length + 2);
    await delay(150);
    assert.deepEqual(f.keys(), [...first, 'Ctrl+X', 'M']);
  });
}

test('F2 callback failure cancels the single request and permits subsequent input', async t => {
  const f = await fixture(t, 'callback', 'F2');
  f.send(event('run', 'recentModel'));
  await until(() => f.stderr().includes('shortcut-cancel single send-error'));
  assert.match(f.stderr(), /fault-injected callback/);
  await delay(170);
  assert.deepEqual(f.keys(), []);
  assert.equal(f.child.exitCode, null);
  assert.equal(f.child.signalCode, null);
  f.send(event('run', 'sessions'));
  await until(() => f.keys().length >= 2);
  await delay(170);
  assert.deepEqual(f.keys(), ['Ctrl+X', 'L']);
});

test('N timeout permits recovery while its late callback cannot interfere', async t => {
  const f = await fixture(t, 'overlap', 'N');
  f.send(event('run', 'newSession'));
  await until(() => f.stderr().includes('shortcut-cancel suffix send-timeout'));
  assert.match(f.stderr(), /fault-injected overlap/);
  assert.doesNotMatch(f.stderr(), /fault-late-callback/);
  assert.equal(f.child.exitCode, null);
  assert.equal(f.child.signalCode, null);
  assert.deepEqual(f.keys(), ['Ctrl+X']);
  f.send(event('run', 'sessions'));
  await until(() => f.keys().length >= 3 && f.stderr().includes('fault-late-callback'));
  await delay(170);
  assert.match(f.stderr(), /fault-recovery-leader-held\r?\nfault-late-callback\r?\nfault-recovery-leader-released/);
  assert.equal(f.stderr().match(/shortcut-cancel [^\r\n]*/g)?.length, 1);
  assert.deepEqual(f.keys(), ['Ctrl+X', 'Ctrl+X', 'L']);
});

test('actual socket closure cancels the suffix with no retry', async t => {
  const f = await fixture(t);
  f.send(event('run', 'sessions'));
  await until(() => f.keys().length === 1);
  f.socket.close();
  await until(() => f.stderr().includes('shortcut-cancel leader socket-closed'));
  await delay(200);
  assert.deepEqual(f.keys(), ['Ctrl+X']);
  assert.equal(f.child.signalCode, null);
  assert.ok(f.child.exitCode === null || f.child.exitCode === 0);
});
