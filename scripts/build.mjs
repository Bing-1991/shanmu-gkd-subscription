// 无依赖构建：node scripts/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import meta from "../src/subscription.mjs";
import categories from "../src/categories.mjs";
import globalGroups from "../src/globalGroups.mjs";
import apps from "../src/apps/index.mjs";

const sub = { ...meta, categories, globalGroups, apps };
mkdirSync(new URL("../dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/gkd.json5", import.meta.url), JSON.stringify(sub));
writeFileSync(
  new URL("../dist/gkd.version.json5", import.meta.url),
  JSON.stringify({ id: meta.id, name: meta.name, version: meta.version }),
);
const groups = apps.reduce((n, a) => n + (a.groups?.length ?? 0), 0) + globalGroups.length;
console.log(`built ${meta.name} v${meta.version}: ${apps.length} apps, ${groups} groups`);
