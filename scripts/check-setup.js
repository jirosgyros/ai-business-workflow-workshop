import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
console.log('Renovation Quote Workshop preflight');
const major=Number(process.versions.node.split('.')[0]);
console.log(`Node: ${process.version} ${major >= 20 ? 'OK' : 'NEEDS VERSION 20+'}`);
for (const file of ['server.js','public/index.html','src/pricing.js','public/interpretation.js','prompts/00-orientation.md']) {
 console.log(`${existsSync(file) ? 'OK' : 'MISSING'} ${file}`);
}
try { execFileSync(process.execPath,['--test','tests/pricing.test.js','tests/rate-card-csv.test.js','tests/interpretation.test.js'],{stdio:'pipe'}); console.log('Baseline tests: PASS'); }
catch { console.log('Baseline tests: FAIL (run npm test to see details)'); process.exitCode=1; }
if (major<20) process.exitCode=1;
console.log('The approval guardrail is intentionally unfinished. You build it in Prompt 03.');
