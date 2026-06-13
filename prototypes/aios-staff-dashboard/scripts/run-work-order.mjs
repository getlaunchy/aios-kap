import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const VAULT_ROOT = "/Users/kapilarora/Documents/Obsidian Vault/OS-Kaps";
const CODEX_BIN = "/Applications/Codex.app/Contents/Resources/codex";
const WORKSPACE = "/Users/kapilarora/Projects/kap-OS-main";

function usage() {
  console.log("Usage: npm run run-work-order -- <obsidian-relative-work-order-path> [--run]");
  console.log("Example: npm run run-work-order -- 'AIOS/Work Orders/20260613-035507-Maya-Collins.md'");
}

const args = process.argv.slice(2);
const workOrderArg = args.find((arg) => !arg.startsWith("--"));
const shouldRun = args.includes("--run");

if (!workOrderArg) {
  usage();
  process.exit(1);
}

const workOrderPath = path.isAbsolute(workOrderArg)
  ? workOrderArg
  : path.join(VAULT_ROOT, workOrderArg);

if (!existsSync(workOrderPath)) {
  console.error(`Work order not found: ${workOrderPath}`);
  process.exit(1);
}

const workOrder = await readFile(workOrderPath, "utf8");
const prompt = [
  "You are Codex / AIOS core executing a staff work order for Kapil.",
  "",
  "Rules:",
  "- Use the staff role, business unit, and Obsidian memory from the work order.",
  "- Use all available Codex capabilities that are safe and relevant.",
  "- Save outputs into the requested asset/code/task locations.",
  "- Update the work order and staff memory with results.",
  "- For image, carousel, or social creative: use GPT Image or another approved image model only. Never create publishable visual assets with Python/Pillow/canvas/programmatic drawing fallbacks.",
  "- If image generation tooling is unavailable, create the brief, copy, art direction, and prompts, then report the blocker instead of making fake draft images.",
  "- Stop before public posting, sending messages, purchases, deleting data, permission changes, or production deploys unless Kapil has given action-time approval.",
  "- If a required credential/tool is missing, do the safe useful parts and report the blocker clearly.",
  "",
  "Work order:",
  "",
  workOrder,
].join("\n");

const previewDir = path.join(WORKSPACE, "prototypes/aios-staff-dashboard/tmp/work-orders");
await mkdir(previewDir, { recursive: true });
const previewPath = path.join(previewDir, `${path.basename(workOrderPath, ".md")}.prompt.md`);
await writeFile(previewPath, prompt, "utf8");

if (!shouldRun) {
  console.log(`Preview prompt written: ${previewPath}`);
  console.log("Codex execution not started. Add --run to execute this work order.");
  process.exit(0);
}

if (!existsSync(CODEX_BIN)) {
  console.error(`Codex CLI not found: ${CODEX_BIN}`);
  process.exit(1);
}

const result = spawnSync(
  CODEX_BIN,
  [
    "exec",
    "--cd",
    WORKSPACE,
    "--add-dir",
    VAULT_ROOT,
    "--add-dir",
    "/Users/kapilarora/Projects/citeagentic-assets",
    "--skip-git-repo-check",
    "-",
  ],
  {
    input: prompt,
    encoding: "utf8",
    stdio: ["pipe", "inherit", "inherit"],
  },
);

process.exit(result.status ?? 1);
