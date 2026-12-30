// 无依赖校验：node scripts/check.mjs
import meta from "../src/subscription.mjs";
import categories from "../src/categories.mjs";
import globalGroups from "../src/globalGroups.mjs";
import apps from "../src/apps/index.mjs";

const errors = [];
const ids = apps.map((a) => a.id);
if (new Set(ids).size !== ids.length) errors.push("duplicate app id");
if (!meta.id || meta.id <= 0) errors.push("subscription id must be positive");
const catNames = categories.map((c) => c.name);
const dangerous = ['text="同意', 'text="允许', 'text="支付', 'text="确认', 'text="提交'];
const scan = (groups, where) => {
  for (const g of groups ?? []) {
    if (where !== "global" && !catNames.some((n) => g.name.startsWith(n)))
      errors.push(`${where}: group "${g.name}" matches no category`);
    for (const r of g.rules ?? [])
      for (const s of r.anyMatches ?? [])
        if (dangerous.some((d) => s.includes(d)))
          errors.push(`${where}/${g.name}: dangerous selector ${s}`);
  }
};
scan(globalGroups, "global");
for (const a of apps) scan(a.groups, a.id);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`check ok: ${apps.length} apps, ${categories.length} categories, ${globalGroups.length} global groups`);
