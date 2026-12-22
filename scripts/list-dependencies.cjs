const parseArgs = require('minimist');
const { dependencies } = require('../package.json');

const { prefix, json } = parseArgs(process.argv.slice(2), {
  string: ['prefix'],
  boolean: ['json'],
  default: { prefix: '' },
});

const matches = Object.entries(dependencies)
  .filter(([name]) => name.startsWith(prefix))
  .sort(([a], [b]) => a.localeCompare(b));

if (json) {
  console.log(JSON.stringify(Object.fromEntries(matches), null, 2));
} else {
  for (const [name, version] of matches) console.log(name, version);
}
