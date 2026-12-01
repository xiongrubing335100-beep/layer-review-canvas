# V2 原生透明输出：本地像素运行时迁移

2026-11-30。仅记录安装与运行时验收；不代表拆分语义质量或 PNG/PSD 端到端已验收。

## 实现

- `requirements-pixels.txt/.lock` 取代 `requirements-rmbg.txt/.lock`。沿用已审查的固定版本、Python 版本条件和全部 wheel SHA-256；保留 Pillow、NumPy、SciPy、OpenCV、scikit-image 及其依赖。
- 新依赖树不包含 rembg、onnxruntime、numba、llvmlite、pymatting、pooch 或模型下载库。
- setup 只准备像素运行时并注册插件；不下载或预热 BRIA。安装和启动探针实际导入像素处理库。
- 保留 `--only-binary=:all:`、`--require-hashes`、pip check、所有锁定 distributions 验证、ABI/平台指纹和原子替换/回滚。
- 当前用户已安装插件未由本任务修改。历史结果文件和旧模型缓存未删除。

## 证据

`output/native-runtime-acceptance/` 为本次隔离验收目录，不纳入产品发布包。

- 新增 native-pixel-runtime 测试先出现两个预期失败（模型预热仍被调用、像素锁不存在），实现后 2/2 通过。
- Python 安装测试 13/13 通过（含有空格路径、Win32 注入文件系统、依赖失败回滚和运行时复用）。
- setup/启动修复/只读探针及新增契约合计 13/13 通过。
- 发布品牌和安装文档契约 18/18 通过；同步了历史硬编码仓库名与当前 `layer-review-canvas` 的差异。
- 真实隔离 Python 3.12 环境：按 hashed lock 联网安装全部像素库成功，`pip check` 无冲突；直接导入 Pillow/NumPy/SciPy/OpenCV/scikit-image 成功，`importlib.util.find_spec` 确认 rembg/onnxruntime/numba/pymatting 均不存在。完整清单见 `installed-evidence.json`。
- 完整 fresh-release 包验证 4/4 通过：宿主原先缺少 npm，按用户授权在项目隔离目录下载 npm 官方 registry 的 npm 10.9.4，校验 registry `dist.integrity`（SHA-512），填充锁定依赖缓存后使用临时 PATH 重跑。真实 `npm ci`、setup、update、源码移走后已安装 MCP 初始化及安装包 PSD 回读均通过；Python 安装和 Node LICENSE 网络在该测试内使用既有 fixture，真实 Python 安装另由上项验证。未全局安装 npm，未绕过缺失工具。工具校验记录见 `npm-tool/integrity.json`，发布测试见 `archive-tests.log`。

- 自包含安装器测试 3/3 通过；无源码目录运行、fresh dist 构建和缺失适配器拒绝发布均保留。
