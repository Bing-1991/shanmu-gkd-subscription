# 杉木的 GKD 订阅

以杉木命名的自建 GKD 订阅。订阅名 **杉木的 GKD 订阅**，作者 **杉木**，id `880202612`，当前 version 2。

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

1. 在 GitHub 账号 `Bing-1991` 下新建公开仓库 `shanmu-gkd-subscription`，把本项目推上去（仓库须公开，GKD 才能免登录拉取订阅）。
2. 订阅链接用 raw 地址：
   `https://raw.githubusercontent.com/Bing-1991/shanmu-gkd-subscription/main/dist/gkd.json5`
3. 国内加速可用 jsDelivr：
   `https://cdn.jsdelivr.net/gh/Bing-1991/shanmu-gkd-subscription@main/dist/gkd.json5`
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

125 个应用条目、997 个规则组；通用选择器覆盖标准跳过/关闭文案。激励视频、自绘界面、网络层广告不在 GKD 能力范围内。精准化靠后续按你的应用列表与快照迭代。
