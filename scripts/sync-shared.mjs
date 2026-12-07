#!/usr/bin/env node
// Copies plugins/designkit/shared/project-context.md into the "## Project context" section of every SKILL.md.
// Each skill must stay self-contained (a skill uploaded alone to the desktop app cannot read sibling
// files), so shared knowledge is authored once and synced, never linked across skills.
//
// Usage: node scripts/sync-shared.mjs          rewrite files
//        node scripts/sync-shared.mjs --check  exit 1 if any file is out of sync
import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { EXPECTED_SKILLS, skillsRoot, read, rel, sharedBlock, sharedRange } from './lib/skills.mjs';

const check = process.argv.includes('--check');
const block = sharedBlock();
let stale = 0;

for (const skill of EXPECTED_SKILLS) {
  const file = join(skillsRoot, skill, 'SKILL.md');
  if (!existsSync(file)) continue;
  const text = read(file);
  const r = sharedRange(text);
  if (!r) {
    console.error(`${rel(file)}: "## Project context" section missing`);
    stale++;
    continue;
  }
  const tail = text.slice(r.end);
  const next = `${text.slice(0, r.start)}${block}\n${tail ? `\n${tail}` : ''}`;
  if (next !== text) {
    stale++;
    if (check) console.error(`${rel(file)}: shared block out of sync`);
    else {
      writeFileSync(file, next);
      console.log(`updated ${rel(file)}`);
    }
  }
}

if (check && stale) process.exit(1);
if (!check) console.log(stale ? `${stale} file(s) updated` : 'all skills in sync');
