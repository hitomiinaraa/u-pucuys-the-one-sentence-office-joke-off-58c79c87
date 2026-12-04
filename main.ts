import { mkdirSync, writeFileSync } from 'node:fs';

const joke = 'I gave my best update on mute, and the team nodded so hard they promoted my silence to a decision.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', joke, 'utf8');
