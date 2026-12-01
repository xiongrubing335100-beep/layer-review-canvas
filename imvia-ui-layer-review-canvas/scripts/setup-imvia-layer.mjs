import os from 'node:os';
import path from 'node:path';
import { realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { installCodexPluginLocked } from './install-codex-plugin.mjs';
import { ensurePersistentPythonRuntimeLocked } from './python-runtime.mjs';
import { withRuntimeInstallLock } from './runtime-install-lock.mjs';

const defaultRepositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function setupImviaLayer({
  repositoryRoot = defaultRepositoryRoot,
  pluginRoot = process.env.IMVIA_LAYER_PLUGIN_DIRECTORY || path.join(os.homedir(), 'plugins', 'imvia-layer'),
  marketplacePath = process.env.IMVIA_LAYER_MARKETPLACE_PATH || path.join(os.homedir(), '.agents', 'plugins', 'marketplace.json'),
  ensurePythonLockedImpl = ensurePersistentPythonRuntimeLocked,
  installLockedImpl = installCodexPluginLocked,
  withLockImpl = withRuntimeInstallLock,
  writeOutput = (chunk) => process.stdout.write(chunk),
  runtimeLockOptions,
} = {}) {
  return withLockImpl({
    pluginRoot,
    lockOptions: runtimeLockOptions,
    task: async () => {
      writeOutput('1/2 创建或更新插件专用 Python 像素处理运行时…\n');
      const python = await ensurePythonLockedImpl({ repositoryRoot, pluginRoot });
      writeOutput(`使用持久 Python ${python.version}：${python.command}\n`);
      writeOutput('2/2 注册 Imvia Layer 插件…\n');
      return installLockedImpl({
        repositoryRoot,
        pluginRoot,
        marketplacePath,
        preparedPython: python,
        writeOutput,
      });
    },
  });
}

const invokedPath = process.argv[1] ? await realpath(path.resolve(process.argv[1])).catch(() => null) : null;
if (invokedPath === fileURLToPath(import.meta.url)) {
  setupImviaLayer().catch((error) => {
    process.stderr.write(`Imvia Layer 初始化失败：${error.message}\n`);
    process.exitCode = 1;
  });
}
