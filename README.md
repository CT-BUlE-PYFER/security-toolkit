# security-toolkit

安全研究与自动化脚本小工具箱。

## 目录

- `ezviz-cloud-api/` — 萤石云（EZVIZ）云 API 登录链路研究脚本：RSA 包装密码、多版本登录端点（v2–v6）、短时 MFA 挑战、token 刷新等（依赖 `pyezvizapi` 模块）。
- `playwright-automation/` — Playwright 登录/注册流程自动化模板（凭据走环境变量，不硬编码）。

## 使用

```bash
pip install pyezvizapi requests
python -m ezviz-cloud-api.endpoints   # 或按各脚本内 main 入口运行
```

Playwright 脚本需要 Node.js + `playwright`：

```bash
export GH_USER=you@example.com
export GH_PASSWORD=your-password
node playwright-automation/login_template.cjs
```

## 免责声明

仅供学习与授权测试使用。