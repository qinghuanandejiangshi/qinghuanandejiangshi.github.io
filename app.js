const CONTRIBUTIONS = [
  {
    repo: "erkamyaman/sleepytoken",
    lang: "Rust",
    group: "rust",
    stars: "1.6k ★",
    prs: 17,
    en: "Decoupled scheduler, CLI init/config, Apple Reminders & Obsidian sources, Homebrew release generator, Windows CI matrix, atomic auth & usage tracking.",
    zh: "调度模块解耦、CLI init/config、Apple 提醒事项与 Obsidian 数据源、Homebrew 发布脚本、Windows CI 及原子权限修复。"
  },
  {
    repo: "EvolvingLMMs-Lab/the-harness",
    lang: "Python",
    group: "python",
    stars: "220 ★",
    prs: 5,
    en: "Host-tool argument schema validation, harness.sdk migration, TUI thinking state alignment, wake retry spin hardening.",
    zh: "宿主工具参数 Schema 校验、harness.sdk 迁移、TUI 思考态契约对齐与唤醒重试自旋防护。"
  },
  {
    repo: "NVlabs/nanolize",
    lang: "Python",
    group: "python",
    stars: "1.3k ★",
    prs: 4,
    en: "Transitive Node manifest scanning, symlink ancestor safety checks, verification baseline integrity, UTF-8 BOM handling in INI configs.",
    zh: "Node 传递依赖清单扫描、符号链接祖先目录安全拦截、基线校验完整性与 INI UTF-8 BOM 修复。"
  },
  {
    repo: "erkamyaman/safe-anything",
    lang: "Rust",
    group: "rust",
    stars: "1.2k ★",
    prs: 4,
    en: "Java taint / SQLi boundary fixes, secret snippet leak prevention, TOML multiline escape parsing, OSV GIT range filtering.",
    zh: "Java 污点与 SQLi 扫描边界修复、密钥片段泄露拦截、TOML 多行转义解析与 OSV 范围过滤。"
  },
  {
    repo: "agnogad/ohmyrust",
    lang: "Rust",
    group: "rust",
    stars: "540 ★",
    prs: 3,
    en: "Target dependency subtable deduplication, Rust line-continuation escape scoping, nested target/ cleanup.",
    zh: "Cargo 目标依赖子表审计去重、Rust 字符串续行转义作用域与嵌套 target 目录清理。"
  },
  {
    repo: "anomalyco/tear",
    lang: "TypeScript",
    group: "ts",
    stars: "1.8k ★",
    prs: 2,
    en: "Model-based testing null vs missing key diff/replay accuracy, Cloudflare queue structured codec buffer & Invalid Date preservation.",
    zh: "基于模型测试的 null/缺失键 diff 与回放精确性、Cloudflare 队列编解码器与 Invalid Date 保留。"
  },
  {
    repo: "redhat-et/ripwire",
    lang: "C++",
    group: "cpp",
    stars: "2.6k ★",
    prs: 2,
    en: "Inherited Python hook dead-override false positives and runnable test-map script detection fixes.",
    zh: "消除继承 Python 钩子的死覆写误报，修复 testmap 可执行测试脚本识别。"
  },
  {
    repo: "genspark-ai/genoffice",
    lang: "TypeScript",
    group: "ts",
    stars: "14.9k ★",
    prs: 2,
    en: "Spreadsheet pivot source inference from single-cell selection and PPTX schema validation for checkout paths with spaces.",
    zh: "单格选区的数据透视表源推断，以及含空格检出路径下的 PPTX Schema 校验修复。"
  },
  {
    repo: "tashfeenahmed/freellmapi",
    lang: "TypeScript",
    group: "ts",
    stars: "65.6k ★",
    prs: 2,
    en: "Transport probe health check warning deduplication and client integration documentation.",
    zh: "健康探针传输告警去重降级与客户端接入文档补充。"
  },
  {
    repo: "openclaw/openclaw",
    lang: "TypeScript",
    group: "ts",
    stars: "396k ★",
    prs: 1,
    en: "Fixed gateway WeChat QR login routing to the intended provider.",
    zh: "修复网关微信二维码登录启动错误 Provider 的路由缺陷。"
  },
  {
    repo: "headroomlabs-ai/headroom",
    lang: "Python",
    group: "python",
    stars: "82.1k ★",
    prs: 1,
    en: "Preserved host file ownership under rootless Podman installations.",
    zh: "修复 rootless Podman 安装环境下宿主机文件属主保留问题。"
  },
  {
    repo: "vitali87/code-graph-rag",
    lang: "Python",
    group: "python",
    stars: "5.5k ★",
    prs: 1,
    en: "Hardened security checks to block destructive rm commands targeting the project root.",
    zh: "安全加固：拦截指向项目根目录的危险 rm 命令。"
  },
  {
    repo: "QwenAudio/qwen-audio-agent",
    lang: "JavaScript",
    group: "ts",
    stars: "3.4k ★",
    prs: 1,
    en: "Preserved configured generic ACP settings in desktop configuration persistence.",
    zh: "修复桌面端配置持久化时保留通用 ACP 设定的问题。"
  },
  {
    repo: "cheaper-inference/OmniRoute",
    lang: "TypeScript",
    group: "ts",
    stars: "OSS",
    prs: 1,
    en: "Stripped invalid OpenCode stream options in executor request normalization.",
    zh: "执行器请求规范化时剥离无效的 OpenCode 流式选项。"
  },
  {
    repo: "azrtydxb/procoder",
    lang: "Go",
    group: "cpp",
    stars: "OSS",
    prs: 1,
    en: "Selected OpenTofu properly during infrastructure check execution.",
    zh: "基础设施检查流程中正确选择 OpenTofu 执行引擎。"
  }
];

const I18N = {
  en: {
    nav_work: "Work",
    nav_oss: "Open Source",
    nav_principles: "Principles",
    nav_guides: "Archive",
    eyebrow: "ENGINEER · PLUTO TECHNOLOGY CO., LTD",
    hero_title_1: "Building deterministic ",
    hero_title_accent: "agent compilers",
    hero_title_2: " for the real web & long-running state.",
    hero_sub: "I'm William Echo (@qinghuanandejiangshi), a software engineer building deterministic AI agent infrastructure — compiling live Chrome sessions into $0-token skills (WebFossil) and active state into bounded requests (CtxTTL).",
    cta_primary: "Explore WebFossil ↗",
    cta_ctxttl: "CtxTTL-OSS ↗",
    cta_secondary: "47 Merged PRs ↗",
    stat_prs: "Merged Upstream PRs",
    stat_repos: "Open-Source Repos",
    stat_langs: "Core Languages",
    stat_focus: "Primary Focus",
    work_kicker: "01 · FLAGSHIP WORK",
    work_title: "Deterministic Agent Compilers",
    work_desc: "Two focused infrastructure compilers eliminating token burn, fragile scraping, and stale context in LLM agents.",
    webfossil_desc: "Compile any logged-in Chrome tab into a deterministic $0-token skill — 23x–67x faster than AI sidebar browser agents. Zero Python runtime dependencies, Cloudflare/Akamai WAF shield, zero-rule 9-protocol unpacker, HTTP-200 auth-trap gate, $0-token drift self-healing, and a constant 2-tool MCP server.",
    ctxttl_desc: "Lifecycle-aware context middleware for long-running LLM agents. Explicitly tracks facts, decisions, constraints, and leases — compiling a deterministic, budget-bounded request from active state via OpenAI-compatible HTTP, MCP control plane, or Python port.",
    oss_kicker: "02 · OPEN SOURCE",
    oss_title: "Upstream Contributions",
    oss_desc: "47 merged PRs across 15 repositories — focused on agent runtimes, static analysis, security boundaries, and cross-platform CLI reliability.",
    oss_verify: "Verify on GitHub ↗",
    prin_kicker: "03 · ENGINEERING PRINCIPLES",
    prin_title: "How I Build",
    p1_title: "Compile, Don't Re-Prompt",
    p1_body: "Repeated vision/DOM browser loops and ever-growing transcripts burn tokens probabilistically. Compile workflows and active state into deterministic artifacts.",
    p2_title: "Fail Closed at Boundaries",
    p2_body: "Separate HTTP-200 auth traps from schema drift, enforce token budgets, guard WAF TLS postures, and surface dropped calls rather than failing silently.",
    p3_title: "Zero-Friction Primitives",
    p3_body: "Zero runtime dependencies, constant 2-tool MCP servers (<250 tokens), and direct daily-Chrome CDP attachment — ship tools that disappear into workflows.",
    guides_kicker: "04 · ARCHIVE & UTILITIES",
    guides_title: "Guides & Earlier Tools",
    statease_short: "No-code desktop statistical analysis workbench for researchers (t-test, ANOVA, regression, PCA).",
    hermes_short: "Zero-friction Windows one-click installer and GUI launcher for Hermes Agent & WebUI.",
    guide_openclaw_title: "OpenClaw Getting Started Guide (中文)",
    guide_openclaw_sub: "Archived step-by-step beginner handbook for installing and configuring OpenClaw."
  },
  zh: {
    nav_work: "旗舰项目",
    nav_oss: "开源贡献",
    nav_principles: "工程理念",
    nav_guides: "工具与归档",
    eyebrow: "工程师 · PLUTO TECHNOLOGY CO., LTD",
    hero_title_1: "构建面向 LLM Agent 的",
    hero_title_accent: "确定性编译器",
    hero_title_2: "——覆盖真实网页技能与长周期状态。",
    hero_sub: "我是 William Echo（@qinghuanandejiangshi），专注于确定性 AI Agent 基础设施：将已登录 Chrome 标签页编译为零 Token 技能（WebFossil），将长周期上下文状态编译为预算有界请求（CtxTTL）。",
    cta_primary: "查看 WebFossil ↗",
    cta_ctxttl: "CtxTTL-OSS ↗",
    cta_secondary: "47 个已合并 PR ↗",
    stat_prs: "已合并上游 PR",
    stat_repos: "贡献开源仓库",
    stat_langs: "核心工程语言",
    stat_focus: "核心技术方向",
    work_kicker: "01 · FLAGSHIP WORK",
    work_title: "旗舰原创项目",
    work_desc: "两个直击 Agent 核心痛点的确定性基础设施编译器：解决 Web 交互高延迟/高 Token 消耗与长周期上下文污染。",
    webfossil_desc: "将任意已登录 Chrome 页面编译为确定性零 Token 技能，比内置 AI 侧边栏浏览器快 23x–67x。零 Python 运行时依赖，内置 Cloudflare/Akamai WAF 护盾、零规则 9 协议解包器、HTTP-200 登录陷阱门控、零 Token 改版自愈与恒定 2 工具 MCP Server。",
    ctxttl_desc: "面向长周期 LLM Agent 的上下文生命周期中间件。对事实、决策、约束与临时指令建模显式生命周期，在严格 Token 预算下编译确定性模型请求，支持 OpenAI 兼容协议、MCP 控制面与 Python 端口。",
    oss_kicker: "02 · OPEN SOURCE",
    oss_title: "开源社区贡献矩阵",
    oss_desc: "累计向 15 个开源项目合并 47 个 PR，聚焦 Agent 运行时可靠性、静态分析、安全边界与跨平台 CLI 体验。",
    oss_verify: "在 GitHub 核验全部 PR ↗",
    prin_kicker: "03 · ENGINEERING PRINCIPLES",
    prin_title: "工程方法论",
    p1_title: "编译优先于反复提示",
    p1_body: "重复的视觉/DOM 代理循环和不断膨胀的聊天记录都在用概率烧 Token。把稳定流程与有效工作状态编译为确定性产物。",
    p2_title: "边界处 Fail-Closed 防守",
    p2_body: "精确区分 HTTP-200 登录失效与页面改版漂移、严格守住 Token 预算与 WAF TLS 边界，绝不静默返回脏数据。",
    p3_title: "极致低摩擦的基础原语",
    p3_body: "零第三方运行时依赖、恒定 2 工具 MCP（<250 Token 开销）、零重登直连日常 Chrome —— 让工程工具无缝融入工作流。",
    guides_kicker: "04 · ARCHIVE & UTILITIES",
    guides_title: "早期工具与文档归档",
    statease_short: "面向科研人员的轻量级零代码桌面统计分析工作台（T 检验、方差分析、回归与 PCA）。",
    hermes_short: "Hermes Agent & WebUI 的 Windows 一键安装与可视化启动工具包。",
    guide_openclaw_title: "OpenClaw 小白使用说明",
    guide_openclaw_sub: "已归档的 OpenClaw 安装、配置与上手实践指南。"
  }
};

const WF_DETAILS = {
  l2: {
    en: "67x faster · 0 tokens · reuses daily Chrome SSO/TLS + WAF shield + $0 drift heal",
    zh: "提速 67x · 0 Token · 零重登复用日常 Chrome 会话与真 TLS，内置 WAF 护盾与零 Token 自愈"
  },
  l3: {
    en: "15x faster · 0 tokens · pure Python 3.11+ stdlib HTTP for headless CI & cron",
    zh: "提速 15x · 0 Token · 纯 Python 3.11+ 标准库无头执行，适合 CI 与定时任务"
  },
  sidebar: {
    en: "Baseline: 18.00s + 54,013 tokens/page · isolated blank webview forces constant re-login",
    zh: "对照组：18.00s + 54,013 Token/页 · 隔离沙箱每次强制重新登录与企业 SSO 验证"
  }
};

const SIM_STATES = {
  t4: {
    rows: [
      { text: 'decision.db = "SQLite"', status: "ASSERT · T4", cls: "", badgeCls: "active" },
      { text: 'lease.debug_mode = true (ttl: 10 turns)', status: "LEASE · T4", cls: "", badgeCls: "lease" }
    ],
    trace: "active: 2  |  dropped: 0  |  budget: 142 / 4096 tok"
  },
  t19: {
    rows: [
      { text: 'decision.db = "SQLite"', status: "SUPERSEDED", cls: "superseded", badgeCls: "dead" },
      { text: 'decision.db = "PostgreSQL"', status: "SUPERSEDE · T19", cls: "", badgeCls: "active" },
      { text: 'lease.debug_mode = true', status: "EXPIRED · T14", cls: "superseded", badgeCls: "dead" }
    ],
    trace: "active: 1  |  pruned: 2  |  conflict: resolved"
  },
  t37: {
    rows: [
      { text: 'constraint.db = "PostgreSQL"', status: "COMPILED", cls: "compiled", badgeCls: "active" },
      { text: 'stale history (SQLite, debug_mode)', status: "ISOLATED", cls: "superseded", badgeCls: "dead" }
    ],
    trace: "trace_id: ctx_37a9  |  deterministic: true  |  0 stale leaks"
  }
};

let currentLang = localStorage.getItem("we_lang") || "en";
let currentFilter = "all";
let currentSim = "t37";
let currentWf = "l2";

function renderWfDetail(mode) {
  currentWf = mode;
  const el = document.getElementById("wf-detail");
  if (el && WF_DETAILS[mode]) {
    el.textContent = WF_DETAILS[mode][currentLang] || WF_DETAILS[mode].en;
  }
  document.querySelectorAll(".bench-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.wf === mode);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("we_theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("we_lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "en" ? "中文" : "EN";
  renderContributions();
  renderWfDetail(currentWf);
}

function renderContributions() {
  const container = document.getElementById("oss-list");
  if (!container) return;
  const items = currentFilter === "all"
    ? CONTRIBUTIONS
    : CONTRIBUTIONS.filter((c) => c.group === currentFilter);

  const dotMap = { rust: "dot-rust", python: "dot-py", ts: "dot-ts", cpp: "dot-cpp" };

  container.innerHTML = items.map((c) => {
    const href = `https://github.com/${c.repo}/pulls?q=is%3Apr+author%3Aqinghuanandejiangshi+is%3Amerged`;
    const summary = currentLang === "zh" ? c.zh : c.en;
    const prLabel = c.prs === 1 ? "1 PR ↗" : `${c.prs} PRs ↗`;
    return `
      <a class="oss-row" href="${href}" target="_blank" rel="noopener noreferrer">
        <div class="oss-repo">
          <span>${c.repo}</span>
          <span class="oss-stars">${c.stars}</span>
        </div>
        <div class="oss-lang"><span class="dot ${dotMap[c.group]}"></span>${c.lang}</div>
        <div class="oss-summary">${summary}</div>
        <div class="oss-count">${prLabel}</div>
      </a>
    `;
  }).join("");
}

function renderSim(step) {
  currentSim = step;
  const data = SIM_STATES[step];
  const body = document.getElementById("sim-body");
  const trace = document.getElementById("sim-trace");
  if (!body || !trace) return;

  body.innerHTML = data.rows.map((r) => `
    <div class="sim-row ${r.cls}">
      <span>${r.text}</span>
      <span class="sim-status ${r.badgeCls}">${r.status}</span>
    </div>
  `).join("");
  trace.textContent = data.trace;

  document.querySelectorAll(".sim-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.step === step);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Init theme
  const savedTheme = localStorage.getItem("we_theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

  // Init language & simulator
  applyLang(currentLang);
  renderSim(currentSim);

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(currentLang === "en" ? "zh" : "en");
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderContributions();
    });
  });

  document.querySelectorAll(".sim-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderSim(tab.dataset.step));
  });

  document.querySelectorAll(".bench-item").forEach((item) => {
    item.addEventListener("click", () => renderWfDetail(item.dataset.wf));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        renderWfDetail(item.dataset.wf);
      }
    });
  });

  // Subtle card spotlight effect
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
});
