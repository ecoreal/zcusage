#!/usr/bin/env node
// Entry point. `node:sqlite` is still marked experimental and prints a warning
// on every start; it is noise for a CLI user, so it is filtered here, before the
// bundled CLI (and with it node:sqlite) is loaded.
// Node's default handler that prints warnings is itself a 'warning' listener,
// so it has to be removed rather than merely accompanied.
process.removeAllListeners('warning');
process.on('warning', (warning) => {
  if (warning.name === 'ExperimentalWarning' && warning.message.includes('SQLite')) return;
  console.warn(warning);
});
await import('../dist/cli.js');
