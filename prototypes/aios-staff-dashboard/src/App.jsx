import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  CircleDollarSign,
  ClipboardList,
  Code2,
  Database,
  FilePlus2,
  FolderOpen,
  GraduationCap,
  ImagePlus,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  Mic,
  Moon,
  Paperclip,
  Plus,
  Search,
  Send,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import faceOne from "./assets/staff-face-01.png";
import faceTwo from "./assets/staff-face-02.png";
import faceThree from "./assets/staff-face-03.png";

const departmentIcons = {
  Marketing: Megaphone,
  Development: Code2,
  Content: MessageSquareText,
  "Sales / Partnerships": Users,
  QA: CheckCircle2,
  Finance: CircleDollarSign,
};

const businessUnits = [
  {
    id: "citeagentic",
    name: "CiteAgentic",
    accent: "AI visibility",
    departments: [
      {
        name: "Marketing",
        staff: [
          {
            id: "ca-marketing",
            name: "Maya Collins",
            role: "CiteAgentic Marketing Manager",
            avatar: faceOne,
            duties: "Campaigns, positioning, AI visibility angles, homepage offers, and demand generation.",
            status: "Training active",
            focus: "MCP campaign",
          },
        ],
      },
      {
        name: "Development",
        staff: [
          {
            id: "ca-dev",
            name: "Nina Patel",
            role: "CiteAgentic Developer",
            avatar: faceThree,
            duties: "MCP flows, scans, billing, Stripe checks, and product improvements.",
            status: "Building",
            focus: "Promo codes",
          },
        ],
      },
      {
        name: "Sales / Partnerships",
        staff: [
          {
            id: "gp-sales",
            name: "Priya Lawson",
            role: "GenPay Sales / Partnerships",
            avatar: faceOne,
            duties: "Sales pipeline, demos, partner channels, and small-business relationships.",
            status: "Ready",
            focus: "Partner demos",
          },
        ],
      },
      {
        name: "Content",
        staff: [
          {
            id: "ca-content",
            name: "Ella Grant",
            role: "CiteAgentic Content Lead",
            avatar: faceTwo,
            duties: "Blogs, LinkedIn, Instagram, YouTube ideas, and founder-led content.",
            status: "Ready",
            focus: "AEO education",
          },
        ],
      },
      {
        name: "Sales / Partnerships",
        staff: [
          {
            id: "ca-sales",
            name: "Rhea Stone",
            role: "CiteAgentic Sales / Partnerships",
            avatar: faceOne,
            duties: "Partner prospects, demo follow-ups, lead notes, and outreach drafts.",
            status: "Online",
            focus: "Demo pipeline",
          },
        ],
      },
      {
        name: "QA",
        staff: [
          {
            id: "ca-qa",
            name: "Ava Brooks",
            role: "CiteAgentic QA Tester",
            avatar: faceTwo,
            duties: "Stripe, login, scans, reports, forms, and release checks.",
            status: "Reviewing",
            focus: "Live Stripe",
          },
        ],
      },
      {
        name: "Finance",
        staff: [
          {
            id: "ca-finance",
            name: "Lena Vale",
            role: "CiteAgentic Finance Officer",
            avatar: faceThree,
            duties: "Stripe revenue, coupon impact, invoices, and cash reporting.",
            status: "Watching",
            focus: "MRR signal",
          },
        ],
      },
    ],
  },
  {
    id: "genpay",
    name: "GenPay",
    accent: "Payroll HR",
    departments: [
      {
        name: "Marketing",
        staff: [
          {
            id: "gp-marketing",
            name: "Sofia Reed",
            role: "GenPay Marketing Manager",
            avatar: faceTwo,
            duties: "Launch messaging, trust content, payroll education, and founder-led updates.",
            status: "Queued",
            focus: "Launch story",
          },
        ],
      },
      {
        name: "Development",
        staff: [
          {
            id: "gp-dev",
            name: "Mira Shah",
            role: "GenPay Developer",
            avatar: faceThree,
            duties: "Payroll workflows, HR modules, onboarding, and release readiness.",
            status: "Planning",
            focus: "MVP scope",
          },
        ],
      },
      {
        name: "Sales / Partnerships",
        staff: [
          {
            id: "au-sales",
            name: "Nova Ray",
            role: "Auric Sales / Partnerships",
            avatar: faceThree,
            duties: "Launch partnerships, influencer relationships, app collaborations, and audience growth channels.",
            status: "Prospecting",
            focus: "Creator partners",
          },
        ],
      },
      {
        name: "Content",
        staff: [
          {
            id: "gp-content",
            name: "Clara Knox",
            role: "GenPay Content Lead",
            avatar: faceOne,
            duties: "Payroll mistake posts, launch content, landing copy, and small business education.",
            status: "Ready",
            focus: "Trust pieces",
          },
        ],
      },
      {
        name: "Finance",
        staff: [
          {
            id: "gp-finance",
            name: "Nadia Park",
            role: "GenPay Finance Officer",
            avatar: faceTwo,
            duties: "Pricing, compliance notes, billing readiness, and cash flow assumptions.",
            status: "Drafting",
            focus: "Pricing model",
          },
        ],
      },
    ],
  },
  {
    id: "auric",
    name: "Auric",
    accent: "Astrology app",
    departments: [
      {
        name: "Marketing",
        staff: [
          {
            id: "au-marketing",
            name: "Iris Moon",
            role: "Auric Marketing Manager",
            avatar: faceThree,
            duties: "App launch messaging, CHANI / Co-Star learnings, store presence, and audience growth.",
            status: "Training",
            focus: "Launch angle",
          },
        ],
      },
      {
        name: "Development",
        staff: [
          {
            id: "au-dev",
            name: "Mila Hart",
            role: "Auric Developer",
            avatar: faceTwo,
            duties: "Mobile release readiness, app flows, compatibility, daily guidance, and store builds.",
            status: "Blocked",
            focus: "Store checklist",
          },
        ],
      },
      {
        name: "Content",
        staff: [
          {
            id: "au-content",
            name: "Selene Fox",
            role: "Auric Content Lead",
            avatar: faceOne,
            duties: "Astrology education, daily guidance, launch posts, charts, and compatibility content.",
            status: "Online",
            focus: "Daily prompts",
          },
        ],
      },
      {
        name: "QA",
        staff: [
          {
            id: "au-qa",
            name: "June Vale",
            role: "Auric QA Tester",
            avatar: faceTwo,
            duties: "Chart flows, app store screenshots, device checks, and release notes.",
            status: "Testing",
            focus: "Core flows",
          },
        ],
      },
    ],
  },
];

const initialMessages = [
  {
    id: 1,
    from: "staff",
    text: "I read my staff memory from Obsidian. I can turn a document, note, or rough idea into tasks, content, or a report.",
    createdAt: "2026-06-13T09:12:00+10:00",
  },
  {
    id: 2,
    from: "user",
    text: "Use the competitor notes and give me one campaign idea for this week.",
    createdAt: "2026-06-13T09:13:00+10:00",
  },
  {
    id: 3,
    from: "staff",
    text: "Working on it. I will compare positioning, pick one practical angle, and report back with the draft assets.",
    createdAt: "2026-06-13T09:14:00+10:00",
  },
];

const schedule = [
  { id: "task-1", day: "Today", title: "MCP demo test", owner: "Development", state: "In progress", unit: "CiteAgentic" },
  { id: "task-2", day: "Today", title: "Stripe promo QA", owner: "QA", state: "Queued", unit: "CiteAgentic" },
  { id: "task-5", day: "Today", title: "Draft MCP launch LinkedIn post", owner: "Marketing", state: "Queued", unit: "CiteAgentic" },
  { id: "task-6", day: "Today", title: "Package homepage MCP section into campaign copy", owner: "Marketing", state: "In progress", unit: "CiteAgentic" },
  { id: "task-8", day: "Today", title: "Create 5-slide Instagram carousel on trending AI search visibility topic", owner: "Marketing", state: "Queued", unit: "CiteAgentic" },
  { id: "task-7", day: "Today", title: "Turn Instagram MCP post into LinkedIn version", owner: "Content", state: "Queued", unit: "CiteAgentic" },
  { id: "task-3", day: "Mon", title: "GenPay launch copy", owner: "Content", state: "Scheduled", unit: "GenPay" },
  { id: "task-4", day: "Tue", title: "Auric store checklist", owner: "Development", state: "Scheduled", unit: "Auric" },
];

function mergeDefaultTasks(storedTasks) {
  const existingIds = new Set(storedTasks.map((task) => task.id));
  return [...storedTasks, ...schedule.filter((task) => !existingIds.has(task.id))];
}

function flattenStaff() {
  return businessUnits.flatMap((unit) =>
    unit.departments.flatMap((department) =>
      department.staff.map((person) => ({
        ...person,
        unit: unit.name,
        department: department.name,
      })),
    ),
  );
}

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function nowIso() {
  return new Date().toISOString();
}

function formatMessageTime(message, now = Date.now()) {
  const raw = message.createdAt || message.time;
  if (!message.createdAt && raw === "Now" && typeof message.id === "number" && message.id > 1_000_000_000_000) {
    return formatMessageTime({ createdAt: new Date(message.id).toISOString() }, now);
  }
  if (!message.createdAt && raw === "Now") return "Earlier";
  if (!raw) return "Earlier";

  const timestamp = Date.parse(raw);
  if (Number.isNaN(timestamp)) return "Earlier";

  const diffSeconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (diffSeconds < 45) return "Just now";
  if (diffSeconds < 90) return "1m ago";
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`;
  if (diffSeconds < 7200) return "1h ago";
  if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)}h ago`;

  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function staffInitialMessage(staff) {
  return [
    {
      id: 1,
      from: "staff",
      text: `I am ${staff.name}. Ask me to learn, plan, write, build, test, or report for my role.`,
      createdAt: nowIso(),
    },
    ...initialMessages.slice(1),
  ];
}

function pathLabel(value) {
  const clean = value.replace(/^`|`$/g, "").trim();
  const parts = clean.split("/");
  return parts.slice(-2).join("/") || clean;
}

function looksLikePath(value) {
  return value.includes("/Users/") || value.startsWith("AIOS/");
}

function parseMarkdownReport(text) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const titleLine = lines.find((line) => line.startsWith("## "));
  const sections = [];
  let current = null;
  const links = [];
  const plainLines = [];

  for (const line of lines) {
    if (line.startsWith("## ")) continue;
    if (line.startsWith("### ")) {
      current = { title: line.replace(/^###\s+/, ""), items: [] };
      sections.push(current);
      continue;
    }

    const item = line.replace(/^-\s+/, "");
    const pathMatches = [...item.matchAll(/`([^`]*(?:\/Users\/|AIOS\/)[^`]*)`/g)];
    for (const match of pathMatches) {
      links.push({ label: pathLabel(match[1]), path: match[1] });
    }

    if (current) current.items.push(item);
    else plainLines.push(item);
  }

  return {
    title: titleLine?.replace(/^##\s+/, "") || "",
    sections,
    links: links.filter((link, index, all) => all.findIndex((candidate) => candidate.path === link.path) === index),
    plainLines,
  };
}

function renderInlineText(text) {
  const pieces = text.split(/(`[^`]+`)/g).filter(Boolean);
  return pieces.map((piece, index) => {
    if (piece.startsWith("`") && piece.endsWith("`")) {
      const value = piece.slice(1, -1);
      return looksLikePath(value)
        ? <a className="inline-path" href={`file://${value}`} key={`${piece}-${index}`}>{pathLabel(value)}</a>
        : <code key={`${piece}-${index}`}>{value}</code>;
    }
    return <span key={`${piece}-${index}`}>{piece}</span>;
  });
}

function MessageBody({ message }) {
  const text = message.text ?? "";
  if (text.startsWith("Progress update")) {
    const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
    return (
      <div className="progress-card">
        <div className="progress-pulse" />
        <div>
          <strong>{lines[0]}</strong>
          {lines.slice(1).map((line) => (
            <p key={line}>{renderInlineText(line)}</p>
          ))}
        </div>
      </div>
    );
  }

  if (text.includes("## Report Back")) {
    const report = parseMarkdownReport(text.replace(/\n\nMemory:.+$/s, ""));
    return (
      <div className="structured-report">
        <div className="report-title">
          <span>Report Back</span>
          <strong>{report.title.replace(/^Report Back\s*-\s*/, "")}</strong>
        </div>
        {report.sections.map((section) => (
          <section className="report-section" key={section.title}>
            <h4>{section.title}</h4>
            <ul>
              {section.items.map((item) => (
                <li key={`${section.title}-${item}`}>{renderInlineText(item)}</li>
              ))}
            </ul>
          </section>
        ))}
        {report.links.length ? (
          <div className="report-links">
            {report.links.map((link) => (
              <a className="file-chip link-chip" href={`file://${link.path}`} key={link.path}>
                <FolderOpen size={13} />
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="message-text">
      {text.split("\n").filter(Boolean).map((line) => (
        <p key={line}>{renderInlineText(line)}</p>
      ))}
    </div>
  );
}

function makeStaffReply({ text, staff, tasks, attachments }) {
  const normalized = text.toLowerCase();
  const staffTasks = tasks.filter((task) => task.unit === staff.unit && task.owner === staff.department);
  const unitDependencies = tasks.filter((task) => task.unit === staff.unit && task.owner !== staff.department);
  const todayTasks = staffTasks.filter((task) => task.day === "Today");
  const todayDependencies = unitDependencies.filter((task) => task.day === "Today" && task.state !== "Completed");
  const activeTasks = todayTasks.filter((task) => task.state !== "Completed");
  const blockedTasks = staffTasks.filter((task) => task.state === "Blocked");

  if (/^(hi|hello|hey|hiya|yo|good morning|good afternoon|good evening)\b/.test(normalized.trim()) || /\bhow are you\b/.test(normalized)) {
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
      "Ask me for my task list, plan, or a report back and I will use my memory.",
    ].join("\n\n");
  }

  if (/(plan|today|agenda|focus|priorit)/.test(normalized)) {
    const taskLines = activeTasks.slice(0, 4).map((task, index) => `${index + 1}. ${task.title} (${task.state})`);
    const dependencyLine = todayDependencies.length
      ? `Cross-team dependencies I am watching: ${todayDependencies.slice(0, 3).map((task) => `${task.title} (${task.owner})`).join("; ")}.`
      : "No cross-team dependency is blocking my department right now.";
    return [
      `For today, I would focus on ${staff.unit} / ${staff.department}.`,
      taskLines.length ? `My plan:\n${taskLines.join("\n")}` : `I do not have a specific task queued for today yet, so I would start with ${staff.focus}.`,
      dependencyLine,
      `Best next move: I will take the highest-impact item first and report back with blockers, output, and next action.`,
    ].join("\n\n");
  }

  if (/(task list|tasks|todo|to do|work on|assigned|what.*on.*list)/.test(normalized)) {
    const taskLines = staffTasks.slice(0, 6).map((task, index) => `${index + 1}. ${task.title} (${task.state})`);
    return staffTasks.length
      ? [`Here is my ${staff.department} task list:`, taskLines.join("\n"), "Top priority: the next CiteAgentic carousel should use the green minimal template style."].join("\n\n")
      : `I do not have tasks assigned yet. Create one from New Task or ask me to plan ${staff.focus}.`;
  }

  if (/(block|stuck|risk|problem)/.test(normalized)) {
    return blockedTasks.length
      ? `The main blocker is ${blockedTasks[0].title}. I would escalate that first, then continue the remaining queued work.`
      : `No blocker is marked for my role right now. I will still watch for missing access, unclear scope, or anything that affects shipping.`;
  }

  if (/(training|learn|knowledge|document|file)/.test(normalized) || attachments.length > 0) {
    return "I will save that into my Obsidian staff memory when the bridge is online. For now, I can only keep it in this browser session.";
  }

  if (/(report|done|status|update)/.test(normalized)) {
    return `Status for ${staff.name}: ${activeTasks.length} active task${activeTasks.length === 1 ? "" : "s"} today, ${blockedTasks.length} blocker${blockedTasks.length === 1 ? "" : "s"}, and current focus is ${staff.focus}.`;
  }

  return `I understand. I will treat this as a ${staff.department} request for ${staff.unit}, use Obsidian memory, and come back with a concrete output plus next action.`;
}

async function postBridge(pathname, payload) {
  const response = await fetch(pathname, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`AIOS bridge returned ${response.status}`);
  return response.json();
}

export function App() {
  const allStaff = useMemo(() => flattenStaff(), []);
  const [selectedId, setSelectedId] = useState(allStaff[0].id);
  const [activeView, setActiveView] = useState("Workspace");
  const [theme, setTheme] = useState(() => readStored("aios-theme", "dark"));
  const [activeTab, setActiveTab] = useState("Chat");
  const [messagesByStaff, setMessagesByStaff] = useState(() => readStored("aios-messages", {}));
  const [draft, setDraft] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [avatarOverrides, setAvatarOverrides] = useState(() => readStored("aios-avatars", {}));
  const [bridgeStatus, setBridgeStatus] = useState("checking");
  const [lastSyncedAt, setLastSyncedAt] = useState("");
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [busyStaffIds, setBusyStaffIds] = useState([]);
  const [unreadStaffIds, setUnreadStaffIds] = useState([]);
  const [tasks, setTasks] = useState(() => mergeDefaultTasks(readStored("aios-tasks", schedule)));
  const [search, setSearch] = useState("");
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", day: "Today", state: "Scheduled" });
  const [activity, setActivity] = useState(() => readStored("aios-activity", [
    "CiteAgentic Marketing reviewed MCP positioning.",
    "Auric Content absorbed CHANI / Co-Star competitor notes.",
    "GenPay Finance queued pricing assumptions for review.",
  ]));
  const messagesEndRef = useRef(null);
  const syncedBriefsRef = useRef(new Set());
  const selectedIdRef = useRef(selectedId);

  const selectedStaff = allStaff.find((staff) => staff.id === selectedId) ?? allStaff[0];
  const selectedAvatar = avatarOverrides[selectedStaff.id] ?? selectedStaff.avatar;
  const messages = messagesByStaff[selectedStaff.id] ?? staffInitialMessage(selectedStaff);
  const selectedTasks = tasks.filter((task) => task.unit === selectedStaff.unit && task.owner === selectedStaff.department);
  const selectedActiveTasks = selectedTasks.filter((task) => task.state !== "Completed");
  const selectedCompletedTasks = selectedTasks.filter((task) => task.state === "Completed");
  const visibleUnits = businessUnits.map((unit) => ({
    ...unit,
    departments: unit.departments
      .map((department) => ({
        ...department,
        staff: department.staff.filter((person) => `${unit.name} ${department.name} ${person.name} ${person.role}`.toLowerCase().includes(search.toLowerCase())),
      }))
      .filter((department) => department.staff.length > 0 || !search),
  }));

  useEffect(() => localStorage.setItem("aios-theme", JSON.stringify(theme)), [theme]);
  useEffect(() => localStorage.setItem("aios-messages", JSON.stringify(messagesByStaff)), [messagesByStaff]);
  useEffect(() => localStorage.setItem("aios-avatars", JSON.stringify(avatarOverrides)), [avatarOverrides]);
  useEffect(() => localStorage.setItem("aios-tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("aios-activity", JSON.stringify(activity)), [activity]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
    setUnreadStaffIds((current) => current.filter((id) => id !== selectedId));
  }, [selectedId]);

  useEffect(() => {
    const timer = window.setInterval(() => setNowTick(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) throw new Error("Bridge offline");
        return response.json();
      })
      .then(() => {
        if (alive) setBridgeStatus("online");
      })
      .catch(() => {
        if (alive) setBridgeStatus("offline");
      });
    return () => {
      alive = false;
    };
  }, []);

  async function syncSelectedStaffMemory({ force = false } = {}) {
    if (!selectedStaff?.id) return;
    try {
      const data = await postBridge("/api/staff-brief", { staff: selectedStaff });
      if (!data?.briefId) return;

      const existingMessages = messagesByStaff[selectedStaff.id] ?? [];
      const alreadySynced =
        !force &&
        (syncedBriefsRef.current.has(data.briefId) ||
          existingMessages.some((message) => message.briefId === data.briefId));

      if (alreadySynced) return;
      syncedBriefsRef.current.add(data.briefId);
      setBridgeStatus("online");
      setLastSyncedAt(nowIso());
      setMessagesByStaff((current) => {
        const currentMessages = current[selectedStaff.id] ?? staffInitialMessage(selectedStaff);
        const withoutOldBrief = currentMessages.filter((message) => message.briefId !== data.briefId);
        return {
          ...current,
          [selectedStaff.id]: [
            ...withoutOldBrief,
            {
              id: `brief-${data.briefId}`,
              briefId: data.briefId,
              from: "staff",
              text: data.text,
              memoryPath: data.memoryPath,
              createdAt: nowIso(),
            },
          ],
        };
      });
      setActivity((items) => [`${selectedStaff.name} synced latest Obsidian training into chat.`, ...items.filter((item) => item !== `${selectedStaff.name} synced latest Obsidian training into chat.`).slice(0, 5)]);
      setActiveTab("Chat");
    } catch {
      setBridgeStatus("offline");
    }
  }

  useEffect(() => {
    syncSelectedStaffMemory();
  }, [selectedStaff.id]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") syncSelectedStaffMemory();
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [selectedStaff.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages, activeTab]);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "m") {
        event.preventDefault();
        startDictation();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  });

  function selectStaff(id) {
    setSelectedId(id);
    setUnreadStaffIds((current) => current.filter((staffId) => staffId !== id));
    setActiveTab("Chat");
    setActiveView("Workspace");
  }

  function markStaffBusy(staffId) {
    setBusyStaffIds((current) => current.includes(staffId) ? current : [...current, staffId]);
  }

  function clearStaffBusy(staffId) {
    setBusyStaffIds((current) => current.filter((id) => id !== staffId));
  }

  function markStaffUnread(staffId) {
    if (selectedIdRef.current === staffId && activeTab === "Chat" && activeView === "Workspace") return;
    setUnreadStaffIds((current) => current.includes(staffId) ? current : [...current, staffId]);
  }

  async function sendMessage() {
    if (!draft.trim() && attachments.length === 0) return;
    const userText = draft.trim() || "Attached files for review and Obsidian memory.";
    const staffAtSend = selectedStaff;
    const staffIdAtSend = selectedStaff.id;
    const attachmentMeta = attachments.map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    const baseMessages = [
      ...messages,
      {
        id: Date.now(),
        from: "user",
        text: userText,
        files: attachments.map((file) => file.name),
        createdAt: nowIso(),
      },
    ];

    setMessagesByStaff((current) => ({ ...current, [staffIdAtSend]: baseMessages }));
    setActivity((items) => [
      `${staffAtSend.name} received a new message via AIOS bridge.`,
      ...items.slice(0, 5),
    ]);
    markStaffBusy(staffIdAtSend);
    setDraft("");
    setAttachments([]);

    try {
      const data = await postBridge("/api/chat", {
        staff: staffAtSend,
        message: userText,
        attachments: attachmentMeta,
      });
      setBridgeStatus("online");
      setMessagesByStaff((current) => ({
        ...current,
        [staffIdAtSend]: [
          ...(current[staffIdAtSend] ?? baseMessages),
          {
            id: Date.now() + 1,
            from: "staff",
            text: data.reply,
            memoryPath: data.memoryPath,
            workOrderPath: data.workOrderPath,
            createdAt: nowIso(),
          },
        ],
      }));
      markStaffUnread(staffIdAtSend);
      if (data.progressUpdates?.length) {
        data.progressUpdates.forEach((update, index) => {
          window.setTimeout(() => {
            setMessagesByStaff((current) => ({
              ...current,
              [staffIdAtSend]: [
                ...(current[staffIdAtSend] ?? baseMessages),
                {
                  id: `progress-${Date.now()}-${index}`,
                  from: "staff",
                  text: update.text,
                  workOrderPath: data.workOrderPath,
                  createdAt: nowIso(),
                },
              ],
            }));
            markStaffUnread(staffIdAtSend);
            setActivity((items) => [`${staffAtSend.name}: ${update.text.split("\n")[0]}.`, ...items.slice(0, 5)]);
          }, 700 * (index + 1));
        });
        window.setTimeout(() => clearStaffBusy(staffIdAtSend), 700 * data.progressUpdates.length + 1600);
      } else {
        clearStaffBusy(staffIdAtSend);
      }
    } catch {
      setBridgeStatus("offline");
      clearStaffBusy(staffIdAtSend);
      const replyText = makeStaffReply({
        text: userText,
        staff: staffAtSend,
        tasks,
        attachments: attachmentMeta,
      });
      setMessagesByStaff((current) => ({
        ...current,
        [staffIdAtSend]: [
          ...(current[staffIdAtSend] ?? baseMessages),
          {
            id: Date.now() + 1,
            from: "staff",
            text: `${replyText}\n\nBridge offline: this answer is a temporary browser fallback, not long-term memory.`,
            createdAt: nowIso(),
          },
        ],
      }));
      markStaffUnread(staffIdAtSend);
    }
  }

  function handleFiles(event) {
    const nextFiles = Array.from(event.target.files || []);
    setAttachments((current) => [...current, ...nextFiles]);
    event.target.value = "";
  }

  function handleAvatarFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatarOverrides((current) => ({
      ...current,
      [selectedStaff.id]: URL.createObjectURL(file),
    }));
    setActivity((items) => [`${selectedStaff.name}'s avatar was updated.`, ...items.slice(0, 5)]);
    event.target.value = "";
  }

  function startDictation() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessagesByStaff((current) => ({
        ...current,
        [selectedStaff.id]: [
          ...(current[selectedStaff.id] ?? staffInitialMessage(selectedStaff)),
          {
            id: Date.now(),
            from: "staff",
            text: "Speech-to-text is not available in this browser yet. Use Chrome voice input or type the note here and I will still route it to Obsidian memory.",
            createdAt: nowIso(),
          },
        ],
      }));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-AU";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript)
        .filter(Boolean)
        .join(" ");
      setDraft((current) => `${current}${current ? " " : ""}${transcript}`);
    };

    recognition.start();
  }

  async function assignTask() {
    const task = {
      id: `task-${Date.now()}`,
      day: "Today",
      title: `Prepare ${selectedStaff.focus.toLowerCase()} next action`,
      owner: selectedStaff.department,
      state: "Queued",
      unit: selectedStaff.unit,
    };
    setTasks((current) => [task, ...current]);
    setActivity((items) => [`${selectedStaff.name} assigned: ${task.title}.`, ...items.slice(0, 5)]);
    setMessagesByStaff((current) => ({
      ...current,
      [selectedStaff.id]: [
        ...(current[selectedStaff.id] ?? staffInitialMessage(selectedStaff)),
      {
        id: Date.now(),
        from: "staff",
        text: "Task logged. I will work from my Obsidian memory, business unit knowledge, and department duties.",
        createdAt: nowIso(),
      },
      ],
    }));
    try {
      await postBridge("/api/action", {
        staff: selectedStaff,
        title: task.title,
        detail: `Created from Assign task button. Owner: ${task.owner}. Day: ${task.day}. Status: ${task.state}.`,
      });
      setBridgeStatus("online");
    } catch {
      setBridgeStatus("offline");
    }
  }

  async function createTask(event) {
    event.preventDefault();
    if (!newTask.title.trim()) return;
    const task = {
      id: `task-${Date.now()}`,
      title: newTask.title.trim(),
      day: newTask.day,
      state: newTask.state,
      owner: selectedStaff.department,
      unit: selectedStaff.unit,
    };
    setTasks((current) => [task, ...current]);
    setActivity((items) => [`Scheduled ${task.title} for ${selectedStaff.name}.`, ...items.slice(0, 5)]);
    setNewTask({ title: "", day: "Today", state: "Scheduled" });
    setNewTaskOpen(false);
    try {
      await postBridge("/api/action", {
        staff: selectedStaff,
        title: task.title,
        detail: `Scheduled from UI. Owner: ${task.owner}. Day: ${task.day}. Status: ${task.state}.`,
      });
      setBridgeStatus("online");
    } catch {
      setBridgeStatus("offline");
    }
  }

  function completeTask(taskId) {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, state: "Completed" } : task));
    const completed = tasks.find((task) => task.id === taskId);
    if (completed) {
      setActivity((items) => [`Completed: ${completed.title}.`, ...items.slice(0, 5)]);
    }
  }

  return (
    <main className={`workspace ${theme}`}>
      <aside className="rail">
        <div className="brand-row">
          <div className="brand-mark">
            <Sparkles size={22} />
          </div>
          <div>
            <strong>AIOS</strong>
            <span>Kapil's AI Operating System</span>
          </div>
        </div>

        <button className="new-task-button" onClick={() => setNewTaskOpen(true)} type="button">
          <Plus size={18} />
          New Task
        </button>

        <button className={`dashboard-button ${activeView === "Workspace" ? "selected" : ""}`} onClick={() => setActiveView("Workspace")} type="button">
          <MessageSquareText size={17} />
          Workspace
        </button>
        <button className={`dashboard-button ${activeView === "Dashboard" ? "selected" : ""}`} onClick={() => setActiveView("Dashboard")} type="button">
          <LayoutDashboard size={17} />
          Dashboard
        </button>
        <button className={`dashboard-button ghost ${activeView === "Calendar" ? "selected" : ""}`} onClick={() => setActiveView("Calendar")} type="button">
          <CalendarDays size={17} />
          Calendar
        </button>
        <button className={`dashboard-button ghost ${activeView === "Analytics" ? "selected" : ""}`} onClick={() => setActiveView("Analytics")} type="button">
          <BarChart3 size={17} />
          Analytics
        </button>

        <div className="unit-list">
          {visibleUnits.map((unit) => (
            <section className="unit" key={unit.id}>
              <div className="unit-header">
                <div>
                  <strong>{unit.name}</strong>
                  <span>{unit.accent}</span>
                </div>
                <ChevronDown size={15} />
              </div>

              {unit.departments.map((department, departmentIndex) => {
                const DepartmentIcon = departmentIcons[department.name] ?? BriefcaseBusiness;
                return (
                  <div className="department" key={`${unit.id}-${department.name}-${departmentIndex}`}>
                    <div className="department-header">
                      <DepartmentIcon size={14} />
                      <span>{department.name}</span>
                    </div>
                    {department.staff.map((person) => {
                      const active = person.id === selectedStaff.id;
                      const isBusy = busyStaffIds.includes(person.id);
                      const hasUnread = unreadStaffIds.includes(person.id);
                      return (
                        <button
                          className={`staff-row ${active ? "active" : ""} ${isBusy ? "busy" : ""} ${hasUnread ? "unread" : ""}`}
                          key={person.id}
                          onClick={() => selectStaff(person.id)}
                          type="button"
                        >
                          <span className="avatar-shell">
                            <img
                              alt={`${person.name} avatar`}
                              className="mini-avatar"
                              src={avatarOverrides[person.id] ?? person.avatar}
                            />
                            {isBusy ? <span aria-label={`${person.name} is working`} className="busy-spinner" /> : null}
                          </span>
                          <span>
                            <strong>{person.name}</strong>
                            <small>{person.role.replace(unit.name, "").trim()}</small>
                          </span>
                          {hasUnread ? <span aria-label={`${person.name} has new output`} className="unread-dot" /> : null}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div>
            <p>AI Team Workspace</p>
            <h1>{selectedStaff.name}</h1>
          </div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input aria-label="Search staff" onChange={(event) => setSearch(event.target.value)} placeholder="Search staff (Cmd+K)" value={search} />
            </div>
            <button className="icon-button notification-button" title="Notifications" type="button">
              <Bell size={18} />
              <span>3</span>
            </button>
            <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} type="button">
              <Sun size={15} />
              <span>{theme === "dark" ? "Dark" : "Light"}</span>
              <Moon size={15} />
            </button>
            <span className={`bridge-pill ${bridgeStatus}`}>
              <Database size={14} />
              Obsidian {bridgeStatus}
            </span>
            <div className="operator-card">
              <img alt="Kapil Arora" src={faceOne} />
              <span>
                <strong>Kapil Arora</strong>
                <small>Operator</small>
              </span>
            </div>
          </div>
        </header>

        {activeView === "Workspace" && <div className="hero-strip">
          <div className="identity-block">
            <img alt={`${selectedStaff.name} portrait`} className="profile-avatar" src={selectedAvatar} />
            <div>
              <span className="status-pill">{selectedStaff.status}</span>
              <h2>{selectedStaff.role.replace(selectedStaff.unit, "").trim()}</h2>
              <div className="profile-meta">
                <span>{selectedStaff.department}</span>
                <span>{selectedStaff.unit}</span>
              </div>
              <p>{selectedStaff.duties}</p>
              <div className="identity-actions">
                <label className="secondary-button">
                  <ImagePlus size={16} />
                  Change face
                  <input accept="image/*" onChange={handleAvatarFile} type="file" />
                </label>
                <button className="primary-button" onClick={assignTask} type="button">
                  <ClipboardList size={16} />
                  Assign task
                </button>
                <button className="secondary-button" onClick={() => syncSelectedStaffMemory({ force: true })} type="button">
                  <Database size={16} />
                  Sync memory
                </button>
              </div>
            </div>
          </div>

          <div className="role-card">
            <span>Memory source</span>
            <strong>Obsidian</strong>
            <p>{bridgeStatus === "online" ? `Synced ${lastSyncedAt ? formatMessageTime({ createdAt: lastSyncedAt }, nowTick) : "just now"}` : "Bridge needs server"}</p>
          </div>
          <div className="role-card">
            <span>Today's tasks</span>
            <strong>{selectedActiveTasks.length} / {selectedTasks.length || 0}</strong>
            <p>{selectedStaff.focus}</p>
          </div>
        </div>}

        {activeView === "Workspace" && <nav className="tabs" aria-label="Staff workspace tabs">
          {["Chat", "Training", "Tasks", "Reports"].map((tab) => (
            <button className={activeTab === tab ? "active" : ""} key={tab} onClick={() => setActiveTab(tab)} type="button">
              {tab}
            </button>
          ))}
        </nav>}

        {activeView === "Workspace" && <section className="work-area">
          <div className="chat-panel">
            {activeTab === "Chat" && (
              <>
                <div className="messages">
                  {messages.map((message, index) => (
                    <article className={`message ${message.from}`} key={`${message.id}-${message.briefId ?? ""}-${index}`}>
                      <div className="message-meta">
                        <span>{message.from === "staff" ? selectedStaff.name : "Kapil"}</span>
                        <small>{formatMessageTime(message, nowTick)}</small>
                      </div>
                      <MessageBody message={message} />
                      {message.memoryPath || message.workOrderPath ? (
                        <div className="file-stack message-links">
                          {message.memoryPath ? (
                            <a className="file-chip link-chip" href={`file:///Users/kapilarora/Documents/Obsidian Vault/OS-Kaps/${message.memoryPath}`}>
                              <Database size={13} />
                              Memory
                            </a>
                          ) : null}
                          {message.workOrderPath ? (
                            <a className="file-chip link-chip" href={`file:///Users/kapilarora/Documents/Obsidian Vault/OS-Kaps/${message.workOrderPath}`}>
                              <FolderOpen size={13} />
                              Work order
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                      {message.files?.length ? (
                        <div className="file-stack">
                          {message.files.map((file) => (
                            <span className="file-chip" key={file}>
                              <Paperclip size={13} />
                              {file}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <div className="composer">
                  <button
                    className={`mic-button ${isListening ? "listening" : ""}`}
                    onClick={startDictation}
                    title="Start speech-to-text (Cmd/Ctrl+Shift+M)"
                    type="button"
                  >
                    <Mic size={18} />
                  </button>
                  <label className="attach-button" title="Attach file">
                    <Paperclip size={18} />
                    <input multiple onChange={handleFiles} type="file" />
                  </label>
                  <textarea
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder={`Train or assign ${selectedStaff.name}...`}
                    value={draft}
                  />
                  <button className="send-button" disabled={!draft.trim() && attachments.length === 0} onClick={sendMessage} type="button">
                    <Send size={18} />
                  </button>
                </div>
                {attachments.length > 0 ? (
                  <div className="pending-files">
                    {attachments.map((file) => (
                      <span key={`${file.name}-${file.size}`}>{file.name}</span>
                    ))}
                  </div>
                ) : null}
              </>
            )}

            {activeTab === "Training" && (
              <div className="training-view">
                <GraduationCap size={24} />
                <h3>Training pack</h3>
                <p>Drop competitor notes, docs, screenshots, voice examples, briefs, or process notes here. The staff member will store them as role-specific knowledge.</p>
                <label className="drop-zone">
                  <FilePlus2 size={24} />
                  Attach training documents
                  <input multiple onChange={handleFiles} type="file" />
                </label>
                <div className="training-notes">
                  <article>
                    <Database size={15} />
                    <span>Training lives in Obsidian staff files, not this codebase.</span>
                  </article>
                  <article>
                    <FolderOpen size={15} />
                    <span>Attachments and corrections are written through the AIOS bridge when it is online.</span>
                  </article>
                </div>
                <div className="knowledge-grid">
                  <span>Business knowledge</span>
                  <span>Competitors</span>
                  <span>Voice and tone</span>
                  <span>Playbooks</span>
                </div>
              </div>
            )}

            {activeTab === "Tasks" && (
              <div className="task-view">
                {tasks.filter((task) => task.unit === selectedStaff.unit && task.owner === selectedStaff.department).map((item) => (
                  <article className="task-row" key={`${item.day}-${item.title}`}>
                    <CheckCircle2 size={18} />
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.unit} / {item.owner} / {item.day}</span>
                    </div>
                    <button className="state-button" onClick={() => completeTask(item.id)} type="button">{item.state}</button>
                  </article>
                ))}
              </div>
            )}

            {activeTab === "Reports" && (
              <div className="report-view">
                <BarChart3 size={24} />
                <h3>Latest report back</h3>
                <p>{selectedStaff.name} will report completed work, blocked items, and suggested next actions here after each task.</p>
                <div className="report-grid">
                  <span>3 tasks queued</span>
                  <span>1 blocker</span>
                  <span>Obsidian memory enabled</span>
                </div>
              </div>
            )}
          </div>

          <aside className="side-context">
            <h3>Today at a glance</h3>
            <div className="glance-grid">
              <div>
                <strong>{selectedCompletedTasks.length}</strong>
                <span>Tasks completed</span>
              </div>
              <div>
                <strong>{selectedTasks.filter((task) => task.state === "In progress").length}</strong>
                <span>In progress</span>
              </div>
              <div>
                <strong>{selectedTasks.filter((task) => task.state === "Blocked").length}</strong>
                <span>Blocked</span>
              </div>
              <div>
                <strong>{selectedActiveTasks.length}</strong>
                <span>Active tasks</span>
              </div>
            </div>
            <div className="mini-calendar">
              <div className="calendar-title">
                <span>June 2026</span>
                <strong>12</strong>
              </div>
              <div className="calendar-grid">
                {Array.from({ length: 21 }, (_, index) => (
                  <span className={index === 11 ? "today" : index % 5 === 0 ? "busy" : ""} key={index}>
                    {index + 1}
                  </span>
                ))}
              </div>
            </div>
            <div className="timeline-list">
              <span>9:00 AM Content Calendar Planning</span>
              <span>11:00 AM MCP Launch Brief</span>
              <span>2:00 PM Review Case Study Draft</span>
            </div>
          </aside>
        </section>}

        {activeView === "Dashboard" && (
          <section className="command-view">
            <div className="command-hero">
              <LayoutDashboard size={24} />
              <div>
                <h2>Operating dashboard</h2>
                <p>Live view of what your AI staff are trained on, working on, and reporting back.</p>
              </div>
            </div>
            <div className="dashboard-grid">
              <article><strong>{tasks.length}</strong><span>Total tasks</span></article>
              <article><strong>{tasks.filter((task) => task.state === "Completed").length}</strong><span>Completed</span></article>
              <article><strong>{bridgeStatus === "online" ? "On" : "Off"}</strong><span>Obsidian bridge</span></article>
              <article><strong>{allStaff.length}</strong><span>Staff online</span></article>
            </div>
            <div className="dashboard-columns">
              <section>
                <h3>Recent activity</h3>
                {activity.map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}
              </section>
              <section>
                <h3>Active tasks</h3>
                {tasks.slice(0, 7).map((task) => (
                  <button className="dashboard-task" key={task.id} onClick={() => setActiveView("Workspace")} type="button">
                    <span>{task.title}</span>
                    <small>{task.unit} / {task.day} / {task.state}</small>
                  </button>
                ))}
              </section>
            </div>
          </section>
        )}

        {activeView === "Calendar" && (
          <section className="command-view">
            <div className="command-hero">
              <CalendarDays size={24} />
              <div>
                <h2>Calendar and future work</h2>
                <p>Drill into scheduled tasks, move work forward, and see what was done when.</p>
              </div>
            </div>
            <div className="calendar-board">
              {["Today", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                <section key={day}>
                  <h3>{day}</h3>
                  {tasks.filter((task) => task.day === day).map((task) => (
                    <article key={task.id}>
                      <Clock3 size={15} />
                      <span>{task.title}</span>
                      <small>{task.unit} / {task.state}</small>
                    </article>
                  ))}
                </section>
              ))}
            </div>
          </section>
        )}

        {activeView === "Analytics" && (
          <section className="command-view">
            <div className="command-hero">
              <BarChart3 size={24} />
              <div>
                <h2>Staff analytics</h2>
                <p>Simple health signals for training coverage, task load, blocked work, and unit balance.</p>
              </div>
            </div>
            <div className="analytics-bars">
              {businessUnits.map((unit) => {
                const unitTasks = tasks.filter((task) => task.unit === unit.name);
                return (
                  <article key={unit.id}>
                    <span>{unit.name}</span>
                    <div><i style={{ width: `${Math.max(18, unitTasks.length * 16)}%` }} /></div>
                    <strong>{unitTasks.length} tasks</strong>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        <footer className="bottom-deck">
          <div className="metric">
            <span>Tasks today</span>
            <strong>8</strong>
          </div>
          <div className="metric">
            <span>Memory bridge</span>
            <strong>{bridgeStatus === "online" ? "On" : "Off"}</strong>
          </div>
          <div className="activity-log">
            <h3>Activity</h3>
            {activity.slice(0, 3).map((item, index) => (
              <p key={`${item}-${index}`}>{item}</p>
            ))}
          </div>
          <div className="calendar-card">
            <CalendarDays size={18} />
            <div>
              <strong>Calendar</strong>
              <span>Today: MCP, Stripe, homepage graphics</span>
            </div>
          </div>
        </footer>
      </section>
      {newTaskOpen && (
        <div className="modal-backdrop">
          <form className="task-modal" onSubmit={createTask}>
            <div className="modal-title">
              <div>
                <h2>Schedule new task</h2>
                <p>{selectedStaff.name} / {selectedStaff.role}</p>
              </div>
              <button className="icon-button" onClick={() => setNewTaskOpen(false)} type="button">
                <X size={18} />
              </button>
            </div>
            <label>
              Task
              <input autoFocus onChange={(event) => setNewTask((current) => ({ ...current, title: event.target.value }))} placeholder="What should this staff member do?" value={newTask.title} />
            </label>
            <div className="modal-grid">
              <label>
                When
                <select onChange={(event) => setNewTask((current) => ({ ...current, day: event.target.value }))} value={newTask.day}>
                  <option>Today</option>
                  <option>Mon</option>
                  <option>Tue</option>
                  <option>Wed</option>
                  <option>Thu</option>
                  <option>Fri</option>
                </select>
              </label>
              <label>
                Status
                <select onChange={(event) => setNewTask((current) => ({ ...current, state: event.target.value }))} value={newTask.state}>
                  <option>Scheduled</option>
                  <option>Queued</option>
                  <option>In progress</option>
                </select>
              </label>
            </div>
            <button className="primary-button modal-submit" type="submit">
              <ClipboardList size={16} />
              Create task
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
