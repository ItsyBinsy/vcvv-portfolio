import { writeFileSync } from 'fs';
import { systemPrompt } from './system-prompt.js';

writeFileSync('prompt.json', JSON.stringify({ systemPrompt }), { encoding: 'utf8' });
writeFileSync('.env.generated', `SYSTEM_PROMPT="${systemPrompt.replace(/"/g, '\\"').replace(/\n/g, '\\n')}"\n`, { encoding: 'utf8' });

console.log(`✓ System prompt generated (${systemPrompt.length} chars)`);
