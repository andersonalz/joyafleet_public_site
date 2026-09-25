import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const nextDirectory = '.next';
const standaloneDirectory = join(nextDirectory, 'standalone');

for (const directory of ['public', join(nextDirectory, 'static')]) {
  if (!existsSync(directory)) continue;

  const destination = join(standaloneDirectory, directory);
  mkdirSync(destination, { recursive: true });
  cpSync(directory, destination, { recursive: true });
}
