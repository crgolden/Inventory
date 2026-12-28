const { spawnSync } = require('node:child_process');

const WINDOWS_PLATFORM = 'win32';

const WINDOWS_SCRIPT = 'start:windows';

const DEFAULT_SCRIPT = 'start:default';

const NPM_RUN = 'run';

const INHERIT_STREAMS = { stdio: 'inherit' };

if (!process.env.npm_execpath) {
  throw new Error('start-os.io.js must run under npm (npm start), which sets npm_execpath to its own npm-cli.js.');
}
const script = process.platform === WINDOWS_PLATFORM ? WINDOWS_SCRIPT : DEFAULT_SCRIPT;
const result = spawnSync(process.execPath, [process.env.npm_execpath, NPM_RUN, script], INHERIT_STREAMS);
process.exit(result.status ?? 1);
