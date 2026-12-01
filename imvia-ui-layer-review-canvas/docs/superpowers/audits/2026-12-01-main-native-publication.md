# 2026-12-01 主分支更新验证

用户要求直接更新 GitHub main，不创建发布分支。远端默认分支为 main。
本地旧 fetch refspec 仅跟踪两个历史分支，因此首次推送被非快进保护拒绝；明确获取 refs/heads/main 后，合并远端 0bd87fd，保留其 Windows 安装、稳定修复路径和测试兼容修正，未强制推送。

解决 README、发布测试与已删除的 BRIA 锁文件冲突；新 Windows wheelhouse 使用 requirements-pixels.lock。安装文档指向仓库默认主分支。

合并结果验证：
- 完整 Node 回归：1110 项，1109 通过、1 跳过、0 失败。
- 本次迁移及远端合并涉及的 Python 模块：137 项全部通过。
- 生产构建通过，git diff --cached --check 通过。
- 额外 Python 全量 discovery 因旧 composite_matte 检查长时间运行而主动停止，未声称全量 Python 通过；日志保留在 output/native-v2-20261130/main-merged-python.log。

本次提交排除无关的本地历史草稿和测试输出。此前真实 PNG/PSD 验收见 2026-11-30-native-transparency-delivery.md。
