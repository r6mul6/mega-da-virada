import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const out = "dist";
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const items = ["index.html", "quiz.html", "obrigado.html", "assets"];
for (const item of items) {
  if (!existsSync(item)) continue;
  await cp(item, `${out}/${item}`, { recursive: true });
}

console.log("Build concluído em dist/");
