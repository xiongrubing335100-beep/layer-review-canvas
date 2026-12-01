# V2 原生透明输出交付验收 — 2026-11-30

## 范围与实现

在现有 V2 中将新去背景任务路由到 native_rgba（处理策略 8、合成契约 4）。ImageGen 直接提供 alpha；原图 RGB 为底，严格原图策略不替换 RGB。局部修复保留显式路径约束；语义改动最多 16 个有原图证据的矩形、合计最多裁剪面积 25%，绑定原始输出哈希。边缘修复仅在有限边带中进行。修复区外 RGB 逐像素一致。

文字移除采用受限区域梯度融合，避免补丁色差接缝。贴边修复使用有效邻居，避免把待修复的画布边界锁回原图。固定画布对齐仅在原图轮廓证据达到既有阈值时采用，不放宽轮廓阈值。

删除 requirements-rmbg.txt/lock，改用 requirements-pixels.txt/lock；安装不再下载或预热 BRIA。历史 matte 的读取/重验证仍兼容。旧兼容脚本保留，不作为新任务路径或运行时依赖。

## 真实模型与文件验收

共执行 2 次内置 ImageGen 真实生成：复杂组合标题一次、紫色 UI 底板去字一次。均原生透明，不调用 BRIA。测试使用隔离文档及当前用户的测试授权，未冒充工作台点击回执，也未覆盖用户文档。后续处理器修正只重放这两份真实原始输出，并以新隔离记录保存 provenance；未重写旧 manifest、未增加模型调用。

最终结果：

- 组合标题：1167×912；原图坐标 (3,276)；PSD 画布 1170×2532。可见前景 RGB 469938/508499（92.42%）与原图完全一致，修复区外 RGB 一致。PNG 和 PSD 已保存。
- 去字底板：391×162；原图坐标 (404,1470)；PSD 画布 1179×2556。文字/日期在证据绑定局部区域内去除；修复区外 RGB 一致。PNG 和 PSD 已保存。

使用正式 export-v2-psd.mjs 导出，并重新解码核对每层名称、尺寸、位置、RGBA 以及合成结果。两份均通过。导出器的同目录临时文件冲突同时修复为独立临时目录并 finally 清理。

证据位于 output/native-v2-20261130：*-final-result.json、*-final-export-result.json、attempts/*/inspection.json、provenance.json、deliverables/。组合 PSD SHA256 为 90a290f3d727d97bbe0bb6c81d8a08fc2af39ae167e53a4bbc24f06d84d3df42；UI PSD 为 754e6bbb91b931a61e2d6b6928a00f46cc00ad2e8064b3b6b133eb01bc766777。

## 验证与安装

- 完整 JavaScript 回归：1090 通过、0 失败、1 跳过（full-tests.log）。
- 最终 Python：53 通过（python-tests.log）。
- 导出器新增重复导出回归及原有导出测试：见 export-tests.log。
- Vite build 通过；git diff --check 通过。
- 独立无 BRIA 环境、完整归档安装与更新、源码移走后的插件运行测试通过；详见 2026-11-30-native-pixel-runtime.md。
- 已执行 setup-imvia-layer.mjs 更新 /Users/a1234/plugins/imvia-layer，已安装 Python 确认上述四项模型依赖均不存在；见 installed-runtime-check.json、install-final.log。

这是两个真实案例及相应回归验收，不代表任意图片都必定通过。未执行 GitHub 推送。已启动的旧 MCP 进程可能仍持有旧模块；本次未把安装成功等同于旧聊天进程已热更新。
