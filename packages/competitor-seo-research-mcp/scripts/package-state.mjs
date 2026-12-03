import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';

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
