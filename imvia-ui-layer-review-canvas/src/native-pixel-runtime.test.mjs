import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { setupImviaLayer } from '../scripts/setup-imvia-layer.mjs';

test('native V2 setup registers verified pixel runtime without downloading a segmentation model', async () => {
  let registered = false;
  await setupImviaLayer({
    ensurePythonLockedImpl: async () => ({ command: 'pixel-python', args: [], version: '3.12' }),
    warmModelImpl: async () => { assert.fail('native V2 must not download or warm BRIA'); },
    installLockedImpl: async ({ preparedPython }) => {
      assert.equal(preparedPython.command, 'pixel-python'); registered = true;
    },
    withLockImpl: async ({ task }) => task(), writeOutput: () => {},
  });
  assert.ok(registered);
});

test('pixel runtime lock covers source compositing but contains no inference model dependency', async () => {
  const lock = await readFile(new URL('../requirements-pixels.lock', import.meta.url), 'utf8');
  for (const name of ['pillow', 'numpy', 'scipy', 'opencv-python-headless', 'scikit-image', 'packaging']) {
    assert.match(lock, new RegExp(`^${name}==`, 'm'));
  }
  assert.doesNotMatch(lock, /^(?:rembg|onnxruntime|pymatting|numba|llvmlite|pooch)==/m);
  const entries = lock.split(/\n(?=[a-z][a-z0-9-]*==)/).slice(1);
  assert.ok(entries.length >= 6);
  for (const entry of entries) assert.match(entry, /--hash=sha256:[a-f0-9]{64}/);
});
