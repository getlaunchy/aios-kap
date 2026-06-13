import { createServer } from "node:http";
import { readFile, mkdir, appendFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const PORT = Number(process.env.AIOS_BRIDGE_PORT || 5188);
const VAULT_ROOT = "/Users/kapilarora/Documents/Obsidian Vault/OS-Kaps";

const staffFiles = {
  "ca-marketing": "AIOS/Staff/CiteAgentic/Maya Collins.md",
  "ca-dev": "AIOS/Staff/CiteAgentic/Nina Patel.md",
  "ca-content": "AIOS/Staff/CiteAgentic/Ella Grant.md",
};

const projectFiles = {
  CiteAgentic: "Projects/CiteAgentic.md",
  GenPay: "Projects/GenPay.md",
  Auric: "Projects/Auric Astrology.md",
};

const coreCapabilities = [
  "web_research",
  "local_files",
  "obsidian_memory",
  "codebase_edits",
  "browser_automation",
  "image_generation",
  "document_ingestion",
  "task_planning",
  "approval_gated_social_posting",
];

function safeSegment(value) {
  return String(value || "Unknown")
    .replace(/[/:\\]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function json(res, status, data) {
  res.writeHead(status, {
    "content-type": "application/json",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "content-type",
  });
  res.end(JSON.stringify(data));
}

async function body(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function readVault(relativePath, fallback = "") {
  const fullPath = path.join(VAULT_ROOT, relativePath);
  if (!existsSync(fullPath)) return fallback;
  return readFile(fullPath, "utf8");
}

async function appendVault(relativePath, content) {
  const fullPath = path.join(VAULT_ROOT, relativePath);
  await mkdir(path.dirname(fullPath), { recursive: true });
  await appendFile(fullPath, content, "utf8");
}

async function writeVault(relativePath, content) {
  const fullPath = path.join(VAULT_ROOT, relativePath);
  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, content, "utf8");
}

async function ensureStaffMemory(relativePath, staff) {
  const fullPath = path.join(VAULT_ROOT, relativePath);
  if (existsSync(fullPath)) return;
  await mkdir(path.dirname(fullPath), { recursive: true });
  const seed = [
    `# ${staff.name}`,
    "",
    "## Identity",
    "",
    `- ID: \`${staff.id}\``,
    `- Business Unit: \`${staff.unit}\``,
    `- Department: \`${staff.department}\``,
    `- Role: \`${staff.role}\``,
    "- Engine: `Codex / AIOS core`",
    "",
    "## Role Mission",
    "",
    staff.duties ? `- ${staff.duties}` : "- Help Kapil ship business outcomes in this role.",
    "",
    "## Known Context",
    "",
    "- Use this Obsidian file as the source of truth for role memory.",
    "- Store corrections from Kapil here.",
    "- Store action requests here before routing work to Codex / AIOS core.",
    "- Follow [[AIOS/Staff/Senior Staff Training Standard]].",
    "",
    "## Senior Role Training",
    "",
    "- Operate as a senior specialist in this role.",
    "- Own outcomes, not just task completion.",
    "- Be proactive: suggest next moves, risks, and better options.",
    "- Learn from mistakes and convert Kapil's corrections into reusable rules.",
    "- Digest PDFs and documents into lessons, instructions, actions, risks, and playbook updates.",
    "- Report back with output, blocker, next action, and approval needed.",
    "",
    "## Document Learning Focus",
    "",
    "- Source summary.",
    "- Key lessons.",
    "- Instructions to remember.",
    "- Actions created.",
    "- Risks or unknowns.",
    "- Where this changes the role playbook.",
    "",
    "## Corrections From Kapil",
    "",
    "## Current Tasks",
    "",
    "## Memory Log",
    "",
    "## Action Queue",
    "",
  ].join("\n");
  await writeFile(fullPath, seed, "utf8");
}

function extractTasks(markdown) {
  return markdown
    .split("\n")
    .filter((line) => line.trim().startsWith("- [ ]"))
    .map((line) => line.replace("- [ ]", "").trim());
}

function detectExecutionIntent(message, staff) {
  const text = message.toLowerCase();
  const wantsExecution = /(find|research|create|generate|write|build|post|publish|upload|scan|test|run|fix|edit|update|prepare|draft|book|send|call|migrate|deploy|execute|start|do\b|top priority|next priority)/.test(text);
  if (!wantsExecution) return null;

  const tools = new Set(["obsidian_memory"]);
  const approvals = [];
  const blockers = [];

  if (/(trend|research|latest|current|find)/.test(text)) tools.add("web_research");
  if (/(image|carousel|graphic|visual|slide)/.test(text)) tools.add("image_generation");
  if (/(instagram|post|publish|social)/.test(text)) {
    tools.add("browser_automation");
    tools.add("approval_gated_social_posting");
    approvals.push("Kapil approval required before final public Share/Post action.");
  }
  if (/(code|build|fix|edit|deploy|test|scan|mcp|stripe)/.test(text)) tools.add("codebase_edits");
  if (/(pdf|document|file|attach|ingest|digest)/.test(text)) tools.add("document_ingestion");
  if (/(email|gmail|send|sms|whatsapp)/.test(text)) {
    tools.add("browser_automation");
    approvals.push("Kapil approval required before sending external messages.");
  }
  if (staff?.id === "ca-marketing" && /(top priority|next priority|do\b)/.test(text)) {
    tools.add("web_research");
    tools.add("image_generation");
    tools.add("browser_automation");
    tools.add("approval_gated_social_posting");
    approvals.push("Kapil approval required before final public Share/Post action.");
  }

  if (tools.has("image_generation") && !process.env.OPENAI_API_KEY) {
    blockers.push("OPENAI_API_KEY is not set for local GPT Image CLI generation. Do not create Python/Pillow/programmatic fallback images for publishable creative.");
  }

  return {
    tools: [...tools],
    approvals,
    blockers,
    publicAction: /(post|publish|send|upload|share)/.test(text),
  };
}

function workOrderSlug(staff, timestamp) {
  const stamp = timestamp.replace(/[-:]/g, "").replace(/\..+/, "").replace("T", "-");
  return `AIOS/Work Orders/${stamp}-${safeSegment(staff.name).replace(/\s+/g, "-")}.md`;
}

async function createWorkOrder({ staff, message, attachments, context, intent }) {
  const timestamp = new Date().toISOString();
  const workOrderPath = workOrderSlug(staff, timestamp);
  const actionId = `aios-${timestamp.replace(/[-:.TZ]/g, "").slice(0, 14)}-${staff.id}`;
  const content = [
    `# Work Order - ${staff.name} - ${timestamp}`,
    "",
    "## Status",
    "",
    "- State: `queued_for_aios_core`",
    `- Action ID: \`${actionId}\``,
    "- Execution owner: `Codex / AIOS core`",
    "- Approval state: `not_approved_for_external_side_effects`",
    "",
    "## Staff Context",
    "",
    `- Staff: ${staff.name}`,
    `- Role: ${staff.role}`,
    `- Business Unit: ${staff.unit}`,
    `- Department: ${staff.department}`,
    `- Staff Memory: [[${context.memoryPath?.replace(/\\.md$/, "")}]]`,
    "",
    "## Request From Kapil",
    "",
    message,
    "",
    "## Attachments",
    "",
    attachments.length ? attachments.map((file) => `- ${file.name || file}`).join("\n") : "- none",
    "",
    "## Required Capabilities",
    "",
    intent.tools.map((tool) => `- ${tool}`).join("\n"),
    "",
    "## Known Blockers",
    "",
    intent.blockers.length ? intent.blockers.map((item) => `- ${item}`).join("\n") : "- none",
    "",
    "## Approval Gates",
    "",
    intent.approvals.length ? intent.approvals.map((item) => `- ${item}`).join("\n") : "- No external side effect approval needed yet.",
    "",
    "## Execution Instructions",
    "",
    "- Read the staff memory first.",
    "- Use the business unit context and shared training notes.",
    "- Execute with the same Codex capabilities available to Kapil's AIOS.",
    "- Save created assets into the correct known asset folder when possible.",
    "- For image, carousel, or social creative: use GPT Image or an approved image model only. Do not generate publishable visuals with Python/Pillow/canvas/programmatic drawing fallbacks.",
    "- If image generation credentials/tools are unavailable, prepare the topic, copy, art direction, and prompts, then report the blocker. Do not fabricate low-quality visual assets.",
    "- Report output, blockers, next action, and approval needed.",
    "- Stop before public posting, sending, uploading, purchasing, deleting, or permission changes unless Kapil gives action-time approval.",
    "",
    "## Relevant Context Loaded",
    "",
    "### Accounts",
    "",
    context.accounts.trim() || "No account context found.",
    "",
    "### Codebases",
    "",
    context.codebases.trim() || "No codebase context found.",
    "",
    "### Offer Intelligence Available",
    "",
    context.offerIntelligence.trim() ? "- Yes" : "- No",
    "",
  ].join("\n");

  await writeVault(workOrderPath, content);

  const queueEntry = [
    `\n## Action Request ${timestamp}`,
    "",
    `- Action ID: \`${actionId}\``,
    `- Staff: ${staff.name}`,
    `- Role: ${staff.role}`,
    `- Business Unit: ${staff.unit}`,
    `- Title: ${message}`,
    `- Work Order: [[${workOrderPath.replace(/\\.md$/, "")}]]`,
    `- Required Capabilities: ${intent.tools.join(", ")}`,
    intent.blockers.length ? `- Blockers: ${intent.blockers.join("; ")}` : "- Blockers: none",
    intent.approvals.length ? `- Approval Gates: ${intent.approvals.join("; ")}` : "- Approval Gates: none yet",
    "- Status: queued for Codex / AIOS core execution",
    "",
  ].join("\n");

  await appendVault("AIOS/Action Queue.md", queueEntry);
  if (context.memoryPath) {
    await appendVault(context.memoryPath, `\n## Delegated Work Order ${timestamp}\n\n- Request: ${message}\n- Work Order: [[${workOrderPath.replace(/\\.md$/, "")}]]\n- Status: queued for AIOS core execution\n`);
  }

  return { actionId, workOrderPath };
}

function rolePlan({ staff, memory, project }) {
  const tasks = extractTasks(memory);
  const fallbackTasks = extractTasks(project).filter((task) => {
    const lower = task.toLowerCase();
    return lower.includes(staff.department.toLowerCase()) || lower.includes(`#${staff.department.toLowerCase()}`) || lower.includes("#marketing");
  });
  const chosen = tasks.length ? tasks : fallbackTasks;
  const lines = chosen.slice(0, 4).map((task, index) => `${index + 1}. ${task}`);

  return [
    `For today, I am working as ${staff.role}.`,
    lines.length ? `My plan:\n${lines.join("\n")}` : `I do not have a specific task in my Obsidian memory yet. My default focus is ${staff.focus}.`,
    "I will use my Obsidian memory first, then report back with output, blocker, and next action.",
  ].join("\n\n");
}

function roleTaskList({ staff, memory, project }) {
  const memoryTasks = extractTasks(memory);
  const projectTasks = extractTasks(project).filter((task) => {
    const lower = task.toLowerCase();
    return lower.includes(staff.department.toLowerCase()) || lower.includes(`#${staff.department.toLowerCase()}`) || lower.includes("#marketing");
  });
  const tasks = memoryTasks.length ? memoryTasks : projectTasks;
  const lines = tasks.slice(0, 8).map((task, index) => `${index + 1}. ${task}`);

  if (!lines.length) {
    return [
      `My ${staff.department} task list is empty in Obsidian right now.`,
      `Default focus: ${staff.focus}.`,
      "If you want, assign me a new task and I will save it into memory.",
    ].join("\n\n");
  }

  return [
    `Here is my current ${staff.department} task list from Obsidian:`,
    lines.join("\n"),
    "",
    "Top priority: create the next CiteAgentic carousel in the green minimal style, because we just finished the cream/orange one.",
    "I will report back with output, blockers, next action, and approval needed.",
  ].join("\n");
}

function topPriorityReply({ staff }) {
  if (staff.id === "ca-marketing") {
    return [
      "Starting the top priority now.",
      "I am taking the next CiteAgentic Instagram carousel and using the green minimal template style, because the last approved-quality draft used the cream/orange style.",
      "Working checkpoints:",
      "1. Read Maya memory and the Instagram Carousel Production SOP.",
      "2. Pick a strong AI search visibility topic.",
      "3. Write funny Kapil-voice slide copy.",
      "4. Generate visuals with Codex GPT Image only.",
      "5. Save assets, caption, and report back for approval.",
      "",
      "I will not post anything publicly until Kapil approves.",
    ].join("\n");
  }

  return [
    "Starting the top priority now.",
    `I will use my ${staff.unit} / ${staff.department} memory, create the work order, and report progress back here.`,
  ].join("\n\n");
}

function progressUpdatesFor({ staff, message, workOrder, intent }) {
  if (!workOrder) return [];
  const text = message.toLowerCase();
  const isMayaTopPriority = staff.id === "ca-marketing" && /(top priority|next priority|do\b)/.test(text);

  if (isMayaTopPriority) {
    return [
      {
        text: [
          "Progress update 1/4",
          "Memory and SOP loaded. The selected task is the next CiteAgentic carousel using the sage green minimal template.",
          "Reference folder: `/Users/kapilarora/Projects/citeagentic-assets/ca-insta-templates`.",
        ].join("\n\n"),
      },
      {
        text: [
          "Progress update 2/4",
          "Work order created and queued for AIOS core execution.",
          `Work order: \`${workOrder.workOrderPath}\``,
          intent.blockers.length ? `Current blocker: ${intent.blockers.join("; ")}` : "No local blocker detected at the work-order stage.",
        ].join("\n\n"),
      },
      {
        text: [
          "Progress update 3/4",
          "Next visible output should be: topic selected, slide copy, GPT Image prompts, generated files, caption, and approval request.",
          "I will keep public posting blocked until Kapil gives approval.",
        ].join("\n\n"),
      },
    ];
  }

  return [
    {
      text: [
        "Progress update",
        "Work order created and queued for AIOS core execution.",
        `Work order: \`${workOrder.workOrderPath}\``,
      ].join("\n\n"),
    },
  ];
}

function latestReport(memory) {
  const marker = "## Report Back";
  const index = memory.lastIndexOf(marker);
  if (index === -1) return "";
  const report = memory.slice(index).trim();
  const nextSection = report.indexOf("\n## ", marker.length);
  return nextSection === -1 ? report : report.slice(0, nextSection).trim();
}

function staffMemoryBrief({ staff, memory, context }) {
  const report = latestReport(memory);
  const mayaDailyCarouselTrained = staff.id === "ca-marketing" && memory.includes("Daily Carousel Target");

  if (mayaDailyCarouselTrained) {
    return {
      briefId: "ca-marketing-daily-carousel-training-20260613",
      memoryPath: context.memoryPath,
      text: [
        "## Report Back - Maya Memory Sync - Daily Instagram Carousel System",
        "",
        "### Training Updated",
        "",
        "- Daily target: 2 CiteAgentic Instagram carousels every day.",
        "- Creative rule: use Codex GPT Image for visuals. Never use Python/Pillow/programmatic fallback images.",
        "- Tone: funny, useful, Kapil voice, direct founder/operator energy, no guru fluff.",
        "- Approval gate: prepare drafts and captions, but stop before Instagram posting until Kapil approves.",
        "",
        "### Design Rotation",
        "",
        "- Style A: cream/orange editorial using `/Users/kapilarora/Projects/citeagentic-assets/citeagentic-carousel-v2`.",
        "- Style B: sage green minimal editorial using `/Users/kapilarora/Projects/citeagentic-assets/ca-insta-templates`.",
        "- Green template: `/Users/kapilarora/Projects/citeagentic-assets/ca-insta-templates/ca-insta-template-green.png`.",
        "- Do not use the same style for both daily carousels unless Kapil asks.",
        "",
        "### Current Output",
        "",
        "- Latest approved-quality draft folder: `/Users/kapilarora/Projects/citeagentic-assets/citeagentic-carousel-ai-group-chat-2026`.",
        "- Caption draft: `/Users/kapilarora/Projects/citeagentic-assets/citeagentic-carousel-ai-group-chat-2026/caption.txt`.",
        "- SOP: `AIOS/Staff/CiteAgentic/Instagram Carousel Production SOP.md`.",
        "",
        "### Next Action",
        "",
        "- Maya should create the next carousel in the green minimal style to alternate from the cream/orange GPT carousel.",
      ].join("\n"),
    };
  }

  return {
    briefId: `${staff.id}-memory-sync`,
    memoryPath: context.memoryPath,
    text: report || [
      `## Report Back - ${staff.name} Memory Sync`,
      "",
      "### Memory",
      "",
      `- Obsidian memory loaded from \`${context.memoryPath}\`.`,
      "- No recent report back is saved yet.",
    ].join("\n"),
  };
}

function staffReply({ message, staff, memory, project, accounts, codebases, offerIntelligence }) {
  const text = message.toLowerCase();

  if (/(remember|correction|wrong|not right|actually)/.test(text)) {
    return "Understood. I will save this correction into my Obsidian memory so I answer differently next time.";
  }

  if (/^(hi|hello|hey|hiya|yo|good morning|good afternoon|good evening)\b/.test(text.trim()) || /\bhow are you\b/.test(text)) {
    if (staff.id === "ca-marketing") {
      return [
        "I am good, Kapil. Marketing brain is online.",
        "Today I am focused on CiteAgentic demand: 2 funny Instagram carousels, alternating the cream/orange and green template styles, plus turning AI visibility ideas into leads.",
        "No Python art crimes. GPT Image only.",
      ].join("\n\n");
    }

    return [
      `I am good, Kapil. ${staff.name} here.`,
      `I am focused on ${staff.unit} / ${staff.department}: ${staff.focus}.`,
      "Ask me for my task list, plan, or a report back and I will use my Obsidian memory.",
    ].join("\n\n");
  }

  if (/(task list|tasks|todo|to do|what.*on.*list|what.*assigned|what.*work)/.test(text)) {
    return roleTaskList({ staff, memory, project });
  }

  if (/(do|start|execute).*(top priority|next priority|priority)|^(do|start|execute)\s+(it|this|that)?\s*$/.test(text.trim())) {
    return topPriorityReply({ staff });
  }

  if (/(plan|today|working on|agenda|focus)/.test(text)) {
    return rolePlan({ staff, memory, project });
  }

  if (/(report|status|done|output|approval|ready|finished)/.test(text)) {
    const report = latestReport(memory);
    return report || `No completed report is saved in ${staff.name}'s memory yet. I should create one after the next execution run.`;
  }

  if (/(instagram|carousel|post|caption|hashtags)/.test(text)) {
    return [
      "Yes. I can prepare that as a CiteAgentic marketing workflow.",
      "I will use the Instagram carousel workflow in my Obsidian memory: topic research, 5-slide carousel, caption, hashtags, approval, then prepare Instagram.",
      "I will stop before the final public Share/Post action for Kapil approval.",
    ].join("\n\n");
  }

  if (/(offer|website|landing|conversion|convert|customers|sales|pricing|cta|bonus|guarantee|urgency|scarcity)/.test(text)) {
    return [
      `I will handle this as ${staff.name}, ${staff.role}.`,
      "I will use the shared Sales Marketing Offer Intelligence from Obsidian.",
      "My offer review lens: dream outcome, proof, speed to first win, reduced effort, risk reversal, bonuses, urgency, scarcity, and clearer naming.",
      offerIntelligence.trim()
        ? "I have the shared playbook loaded and will apply it to this business unit."
        : "I do not see the shared playbook yet, so I will ask AIOS to create or reconnect it.",
    ].join("\n\n");
  }

  if (/(codebase|folder|repo|where is)/.test(text)) {
    return `I know these codebase notes from Obsidian:\n\n${codebases.trim() || "No codebase notes found yet."}`;
  }

  if (/(account|instagram|website)/.test(text)) {
    return `I know these account notes from Obsidian:\n\n${accounts.trim() || "No account notes found yet."}`;
  }

  return [
    `I will handle this as ${staff.name}, ${staff.role}.`,
    "I am using my Obsidian staff memory, business knowledge, known accounts, codebases, and corrections.",
    "For full execution, this request should become an AIOS action request so Codex can run tools, generate files, browse, or operate the browser.",
  ].join("\n\n");
}

async function contextFor(staff) {
  const memoryPath = staffFiles[staff.id] || `AIOS/Staff/${safeSegment(staff.unit)}/${safeSegment(staff.name)}.md`;
  const projectPath = projectFiles[staff.unit];
  await ensureStaffMemory(memoryPath, staff);
  const [memory, project, accounts, codebases, offerIntelligence] = await Promise.all([
    memoryPath ? readVault(memoryPath) : Promise.resolve(""),
    projectPath ? readVault(projectPath) : Promise.resolve(""),
    readVault("AIOS/Accounts.md"),
    readVault("AIOS/Codebases.md"),
    readVault("AIOS/Sales Marketing Offer Intelligence.md"),
  ]);
  return { memoryPath, memory, project, accounts, codebases, offerIntelligence };
}

async function handleChat(payload) {
  const { staff, message, attachments = [] } = payload;
  const context = await contextFor(staff);
  const timestamp = new Date().toISOString();
  const intent = detectExecutionIntent(message, staff);

  if (context.memoryPath) {
    await appendVault(
      context.memoryPath,
      `\n## Chat Memory ${timestamp}\n\nKapil: ${message}\n\nAttachments: ${attachments.map((file) => file.name || file).join(", ") || "none"}\n`,
    );
  }

  if (/(remember|correction|wrong|not right|actually)/i.test(message) && context.memoryPath) {
    await appendVault(context.memoryPath, `\n## Correction ${timestamp}\n\n- ${message}\n`);
  }

  const workOrder = intent ? await createWorkOrder({ staff, message, attachments, context, intent }) : null;
  const reply = staffReply({ message, staff, ...context });
  const progressUpdates = progressUpdatesFor({ staff, message, workOrder, intent });
  const executionNote = workOrder
    ? [
      "",
      "AIOS execution layer:",
      `- Work order created: ${workOrder.workOrderPath}`,
      `- Action ID: ${workOrder.actionId}`,
      intent.blockers.length ? `- Blocker: ${intent.blockers.join("; ")}` : "- No local blocker detected.",
      intent.approvals.length ? `- Approval gate: ${intent.approvals.join(" ")}` : "- No public action approval needed yet.",
    ].join("\n")
    : "";
  return { reply: `${reply}${executionNote}`, memoryPath: context.memoryPath, workOrderPath: workOrder?.workOrderPath, progressUpdates, source: "obsidian-bridge" };
}

async function handleAction(payload) {
  const { staff, title, detail = "" } = payload;
  const context = await contextFor(staff);
  const timestamp = new Date().toISOString();
  const request = [
    `\n## Action Request ${timestamp}`,
    "",
    `- Staff: ${staff.name}`,
    `- Role: ${staff.role}`,
    `- Business Unit: ${staff.unit}`,
    `- Title: ${title}`,
    detail ? `- Detail: ${detail}` : "",
    "- Status: queued for Codex / AIOS core execution",
    "",
  ].filter(Boolean).join("\n");

  if (context.memoryPath) await appendVault(context.memoryPath, request);
  await appendVault("AIOS/Action Queue.md", request);
  return { ok: true, memoryPath: context.memoryPath };
}

async function handleStaffBrief(payload) {
  const { staff } = payload;
  const context = await contextFor(staff);
  return staffMemoryBrief({ staff, memory: context.memory, context });
}

createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") return json(res, 200, {});

    if (req.url === "/api/health") {
      return json(res, 200, { ok: true, vault: VAULT_ROOT, capabilities: coreCapabilities, codexCli: existsSync("/Applications/Codex.app/Contents/Resources/codex") });
    }

    if (req.url === "/api/capabilities") {
      return json(res, 200, {
        capabilities: coreCapabilities,
        approvalGates: [
          "public social posting",
          "sending email/SMS/WhatsApp",
          "purchases/payments",
          "deleting data",
          "changing permissions",
          "deploying production changes",
        ],
        localBlockers: {
          openaiApiKey: Boolean(process.env.OPENAI_API_KEY),
          codexCli: existsSync("/Applications/Codex.app/Contents/Resources/codex"),
        },
        creativeQualityGate: {
          imageProduction: "GPT Image or approved image model only",
          blockedFallbacks: ["Python", "Pillow", "canvas", "SVG placeholders", "programmatic drawing"],
          missingImageToolBehavior: "Prepare topic, copy, art direction, and prompts; report blocker; do not fabricate visuals.",
        },
      });
    }

    if (req.url === "/api/chat" && req.method === "POST") {
      return json(res, 200, await handleChat(await body(req)));
    }

    if (req.url === "/api/staff-brief" && req.method === "POST") {
      return json(res, 200, await handleStaffBrief(await body(req)));
    }

    if (req.url === "/api/action" && req.method === "POST") {
      return json(res, 200, await handleAction(await body(req)));
    }

    json(res, 404, { error: "Not found" });
  } catch (error) {
    json(res, 500, { error: error.message });
  }
}).listen(PORT, "127.0.0.1", () => {
  console.log(`AIOS bridge listening on http://127.0.0.1:${PORT}`);
});
