const WebSocket = require(process.env.TEST_WS_PATH);
const send = WebSocket.prototype.send;
let injected = false;
let lateCallback;
WebSocket.prototype.send = function (data, callback) {
  const key = JSON.parse(data).keylist;
  if (!injected && key === process.env.TEST_FAULT_KEY) {
    injected = true;
    const mode = process.env.TEST_FAULT;
    console.error(`fault-injected ${mode}`);
    if (mode === 'exception') throw new Error('test injection');
    if (mode === 'callback') return queueMicrotask(() => callback(new Error('test injection')));
    if (mode === 'timeout') return setTimeout(() => {
      console.error('fault-late-callback');
      callback();
    }, 950);
    if (mode === 'overlap') {
      lateCallback = callback;
      return;
    }
    if (mode === 'sdk') return send.call(this, data, (err) => {
      callback(err);
      setTimeout(() => this.emit('error', new Error('test injection')), 20);
    });
  }
  if (lateCallback && key === 'Ctrl+X') {
    const stale = lateCallback;
    lateCallback = undefined;
    // The new leader is actually sent, but its callback (and thus L) waits
    // until after we deliver the old N callback.
    return send.call(this, data, (error) => {
      console.error('fault-recovery-leader-held');
      console.error('fault-late-callback');
      stale();
      console.error('fault-recovery-leader-released');
      callback(error);
    });
  }
  return send.apply(this, arguments);
};
