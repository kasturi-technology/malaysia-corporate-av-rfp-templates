import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));

export const TEMPLATE_FILES = Object.freeze([
  'templates/01-huddle-and-meeting-room-rfp.md',
  'templates/02-executive-boardroom-acoustics-dsp-rfp.md',
  'templates/03-indoor-led-video-wall-rfp.md',
  'templates/04-malaysia-compliance-sirim-sla-schedule.md'
]);

export function loadTemplate(relativePath) {
  if (!TEMPLATE_FILES.includes(relativePath)) {
    throw new RangeError(`Unknown template: ${relativePath}`);
  }
  return readFileSync(join(ROOT, relativePath), 'utf8');
}
