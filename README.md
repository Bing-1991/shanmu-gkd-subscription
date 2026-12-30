# 杉木的 GKD 订阅

以杉木命名的自建 GKD 订阅。订阅名 **杉木的 GKD 订阅**，作者 **杉木**，id `880202612`，当前 version 3。

与 id667 社区订阅的关系：那份保留原名作大底座并自动更新；这份是你自己的订阅，名字、规则、开关都归你控制。两者可在 GKD 里并存。

## 结构

```text
shanmu-gkd-subscription/
├── package.json            # build / check 命令
├── src/
│   ├── subscription.mjs    # 订阅名、作者、id、version（改名改这里）
│   ├── categories.mjs      # 分类与默认开关（仅开屏广告默认开）
│   ├── globalGroups.mjs    # 5 组全局规则
│   └── apps/
│       ├── index.mjs       # 应用汇总（新增应用后在这里加一行 import）
│       └── <包名>.mjs      # 每应用一个文件，8 组规则
├── scripts/
│   ├── build.mjs           # 无依赖构建 dist
│   └── check.mjs           # 校验：包名重复、分类前缀、危险选择器
└── dist/
    ├── gkd.json5           # 构建产物：导入 GKD 的就是它
    └── gkd.version.json5   # 更新检查文件（与 gkd.json5 同目录托管）
```

## 本地使用（现在就能用）

把 `dist/gkd.json5` 本地导入 GKD，列表里显示「杉木的 GKD 订阅」。本地导入不会自动更新，改规则后重新构建再导入。

## 托管成链接订阅（可自动更新）

1. 在 GitHub 新建仓库（例如 `shanmu-gkd-subscription`），把本项目推上去。
2. 订阅链接用 raw 地址：
   `https://raw.githubusercontent.com/<你的用户名>/shanmu-gkd-subscription/main/dist/gkd.json5`
3. 国内加速可用 jsDelivr：
   `https://cdn.jsdelivr.net/gh/<你的用户名>/shanmu-gkd-subscription@main/dist/gkd.json5`
4. 以后改规则：改 `src/` → `src/subscription.mjs` 里 version +1 → 运行构建 → 提交推送。GKD 会通过同目录的 `gkd.version.json5` 检查更新。

## 改规则

- 改名字/版本：`src/subscription.mjs`
- 新增应用：复制一个 `src/apps/<包名>.mjs` 改包名和名称，再在 `src/apps/index.mjs` 加 import。
- 精准规则：拿到 GKD 快照链接后，把对应应用文件里的通用选择器换成快照节点的选择器，并保留 snapshotUrls 方便日后维护。
- 安全红线：不点击同意/允许/支付/确认/提交；金融支付应用默认禁用；权限提示分类默认关。

## 命令

```bash
node scripts/check.mjs   # 校验
node scripts/build.mjs   # 构建 dist/gkd.json5
```

无需安装任何依赖，Node 18+ 即可。

## 覆盖与边界

264 个应用条目、2635 个规则组；通用选择器覆盖标准跳过/关闭文案。激励视频、自绘界面、网络层广告不在 GKD 能力范围内。精准化靠后续按你的应用列表与快照迭代。

## 更新日志

### v3（2026-12-31）
- 应用覆盖 125 → 264 个条目：新增 AI 助手（豆包、DeepSeek、Kimi、通义、元宝、ChatGPT、Claude、Gemini 等）、短视频极速版、短剧、社交、购物、出行、办公、资讯、健康、音乐、创作工具、游戏、厂商生态与更多银行/政务（默认禁用）。
- 规则组 997 → 2635 组：新增「分段广告」「其他」分类，每应用 10 组。
- 选择器增强：开屏新增 count_down、skip_btn、tv_skip、iv_skip、btn_skip、ad_skip 等常见跳过按钮 id、互动广告旁侧关闭、繁体跳過、英文 skip 描述；弹窗新增 iv_close、img_close、btn_close、closeIv 等关闭 id；更新提示新增暂不升级、忽略此版本、英文 Not now/Later/Ignore 等文案。
- 稳定性：开屏匹配窗口 10s → 8s，全局开屏加 forcedTime/priorityTime 与共享冷却，减少误触与重复点击；其余分类仍默认关闭，金融/支付/政务默认禁用，不点击同意/允许/支付/确认/提交。
