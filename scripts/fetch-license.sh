#!/usr/bin/env bash
# 下载 GPL-3.0 完整许可证文本到 LICENSE（仓库内仅内置许可证声明与免责条款）。
set -euo pipefail
cd "$(dirname "$0")/.."
curl -fsSL https://www.gnu.org/licenses/gpl-3.0.txt -o LICENSE
echo "LICENSE refreshed: $(wc -c < LICENSE) bytes"
