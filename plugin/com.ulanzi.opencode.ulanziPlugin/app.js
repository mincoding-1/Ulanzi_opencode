import UlanziApi from './sdk/ulanziApi.js';

const uuid = 'com.ulanzi.ulanzistudio.opencode';
const keys = new Map([
  [`${uuid}.sessions`, ['Ctrl+X', 'L']],
  [`${uuid}.models`, ['Ctrl+X', 'M']],
  [`${uuid}.agents`, ['Ctrl+X', 'A']],
  [`${uuid}.newSession`, ['Ctrl+X', 'N']],
  [`${uuid}.previousTab`, ['Ctrl+Shift+Tab']],
  [`${uuid}.nextTab`, ['Ctrl+Tab']],
  [`${uuid}.latestMessage`, ['End']],
  [`${uuid}.recentModel`, ['F2']],
  [`${uuid}.pageUp`, ['PageUp']],
  [`${uuid}.pageDown`, ['PageDown']],
  [`${uuid}.firstMessage`, ['Home']],
  [`${uuid}.lastUserMessage`, ['Alt+End']],
  [`${uuid}.previousUnreadTab`, ['Alt+Shift+Up']],
  [`${uuid}.nextUnreadTab`, ['Alt+Shift+Down']],
  [`${uuid}.nextAgent`, ['Shift+Tab']],
  [`${uuid}.recentModelReverse`, ['Shift+F2']],
  [`${uuid}.timeline`, ['Ctrl+X', 'G']],
  [`${uuid}.copyMessage`, ['Ctrl+X', 'Y']],
  ...Array.from({length: 10}, (_, i) => [`${uuid}.tab${i + 1}`, [`Ctrl+${(i + 1) % 10}`]]),
  [`${uuid}.reopenTab`, ['Ctrl+Shift+T']],
  [`${uuid}.openRecent`, ['Ctrl+O']],
  [`${uuid}.cycleVariant`, ['Ctrl+T']],
  [`${uuid}.showStatus`, ['Ctrl+X', 'S']],
  [`${uuid}.toggleSidebar`, ['Ctrl+X', 'B']],
  [`${uuid}.toggleTerminal`, ['Ctrl+X', 'T']],
  [`${uuid}.closeTab`, ['Ctrl+X', 'W']],
  [`${uuid}.commandPalette`, ['Ctrl+P']],
  [`${uuid}.subagentPicker`, ['Down']],
  [`${uuid}.parentSession`, ['Up']],
  [`${uuid}.halfPageUp`, ['Ctrl+Alt+U']],
  [`${uuid}.halfPageDown`, ['Ctrl+Alt+D']],
  [`${uuid}.whichKey`, ['Ctrl+Alt+K']],
  [`${uuid}.focusSessionPane`, ['Ctrl+X', 'Left']],
  [`${uuid}.focusRightPane`, ['Ctrl+X', 'Right']],
  [`${uuid}.selectTerminal`, ['Ctrl+X', 'Down']],
  [`${uuid}.lineUp`, ['Ctrl+Alt+Y']],
  [`${uuid}.lineDown`, ['Ctrl+Alt+E']],
  [`${uuid}.renameSession`, ['Ctrl+R']],
  [`${uuid}.previewPromptImage`, ['Ctrl+X', 'I']],
  [`${uuid}.previousUserMessage`, ['Ctrl+Shift+F7']],
  [`${uuid}.nextUserMessage`, ['Ctrl+Shift+F8']],
]);
const api = new UlanziApi();
let active;

function end(token, reason) {
  if (!token || active !== token) return;
  clearTimeout(token.timer);
  active = undefined;
  if (reason) console.error(`shortcut-cancel ${token.stage} ${reason}`);
}

function send(token, stage, keylist, next) {
  if (active !== token) return;
  token.stage = stage;
  const socket = token.socket;
  if (socket !== api.websocket || socket.readyState !== 1) {
    end(token, 'socket-unavailable');
    return;
  }
  token.timer = setTimeout(() => end(token, 'send-timeout'), 750);
  try {
    socket.send(JSON.stringify({
      cmd: 'hotkey', uuid, key: api.key, actionid: api.actionid, keylist,
    }), (error) => {
      if (active !== token) return;
      clearTimeout(token.timer);
      if (error) end(token, 'send-error');
      else next();
    });
  } catch {
    end(token, 'send-exception');
  }
}

api.onError(() => end(active, 'sdk-error'));
api.onClose(() => end(active, 'socket-closed'));
api.onRun((message) => {
  const sequence = keys.get(message?.uuid);
  if (!sequence || active || api.websocket?.readyState !== 1) return;
  const token = {socket: api.websocket};
  active = token;
  const [first, last] = sequence;
  if (!last) {
    send(token, 'single', first, () => end(token));
  } else {
    send(token, 'leader', first, () => {
      token.timer = setTimeout(() => send(token, 'suffix', last, () => end(token)), 120);
    });
  }
});
api.connect(uuid);
