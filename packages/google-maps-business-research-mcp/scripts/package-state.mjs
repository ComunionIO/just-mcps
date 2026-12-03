import assert from 'node:assert/strict';
import { readFile, realpath } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const optional = async file => {
  try { return await readFile(file); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
};

/** Capture the package and the lockfile that actually governs its installation. */
export async function capturePackageState(directory) {
  const project = resolve(directory), manifestPath = join(project, 'package.json');
  const manifestBytes = await readFile(manifestPath), manifest = JSON.parse(manifestBytes);
  const localLock = join(project, 'package-lock.json'), localBytes = await optional(localLock);
  const files = new Map([[manifestPath, manifestBytes], [localLock, localBytes]]);
  for (let ancestor = dirname(project); ; ancestor = dirname(ancestor)) {
    const parentPath = join(ancestor, 'package.json'), parentBytes = await optional(parentPath);
    if (parentBytes && JSON.parse(parentBytes).workspaces) {
      const lockPath = join(ancestor, 'package-lock.json'), lockBytes = await optional(lockPath);
      const key = relative(ancestor, project).split(sep).join('/');
      const entry = lockBytes && JSON.parse(lockBytes).packages?.[key];
      if (entry && !key.startsWith('node_modules/')) {
        assert.ok(!entry.name || entry.name === manifest.name, 'Workspace package identity differs from the root lockfile.');
        assert.equal(entry.version, manifest.version, 'Workspace lockfile is stale; update it from the workspace root.');
        files.set(parentPath, parentBytes); files.set(lockPath, lockBytes);
        return { files, lockfile: lockPath, workspaceRoot: ancestor };
      }
    }
    if (dirname(ancestor) === ancestor) break;
  }
  assert.ok(localBytes, 'No matching package-lock.json; install dependencies from the governing workspace or standalone package root first.');
  return { files, lockfile: localLock, workspaceRoot: null };
}

export async function assertPackageStateUnchanged(state) {
  for (const [file, original] of state.files) {
    assert.deepEqual(await optional(file), original, `Package smoke changed installation state: ${file}`);
  }
}

/** Check the SDK that Node actually loads, including hoisted workspace installs. */
export async function assertRegistrySdk(state, expectedVersion, resolvedEntry) {
  let directory = dirname(await realpath(fileURLToPath(resolvedEntry))), manifest;
  for (;;) {
    const bytes = await optional(join(directory, 'package.json'));
    if (bytes) {
      const candidate = JSON.parse(bytes);
      if (candidate.name === '@openanysi/openany-core') { manifest = candidate; break; }
    }
    const parent = dirname(directory);
    assert.notEqual(parent, directory, 'Cannot locate the resolved registry SDK package.');
    directory = parent;
  }
  const key = relative(await realpath(dirname(state.lockfile)), directory).split(sep).join('/');
  assert.ok(!key.startsWith('../') && /(^|\/)node_modules\/@openanysi\/openany-core$/.test(key),
    'Use a registry SDK installed under the governing package or workspace root.');
  const lock = JSON.parse(await readFile(state.lockfile, 'utf8')), entry = lock.packages?.[key];
  assert.ok(entry && !entry.link && typeof entry.resolved === 'string' && entry.resolved.startsWith('https://registry.npmjs.org/'),
    'The resolved registry SDK must have an npm registry lock entry, not a file or linked dependency.');
  assert.equal(manifest.version, expectedVersion, 'Installed SDK version differs from the exact dependency pin.');
  assert.equal(entry.version, expectedVersion, 'Locked SDK version differs from the exact dependency pin.');
  return { version: manifest.version };
}
