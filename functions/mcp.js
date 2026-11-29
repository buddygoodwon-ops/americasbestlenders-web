// America's Best Lenders — MCP server (Model Context Protocol, Streamable HTTP)
// Endpoint: https://americasbestlenders.com/mcp
// Lets AI assistants (Claude, ChatGPT, Perplexity, Gemini...) look up our loan programs,
// the America's Best Guarantee, and contact info, and hand borrowers the right
// application, upload or booking link.

const SERVER = { name: "americas-best-lenders-mcp", title: "America's Best Lenders", version: "1.0.0" };
const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const SITE = "https://americasbestlenders.com";
const APP = "https://americasbestlenders.zite.so";
const BOOK_URL = "https://calendly.com/glenn-wilbor-americasbestlenders/30min";
const UPLOAD_URL = APP + "/upload";

const COMPANY = {
  name: "America's Best Lenders",
  slogan: "Truth. Value. and American Dream!",
  tagline: "Truth. Justice. And the American Dream! Super Powered Guaranteed.",
  description:
    "America's Best Lenders shops a network of 48 lenders for HELOCs and home equity lines, purchase loans, cash-out refinance, Stated Income (non-QM) mortgages and reverse mortgages, so borrowers get the best rate without shopping lender by lender. Open 24/7.",
  website: SITE + "/",
  legal_entity: "A division of KW Mortgage Enterprises Inc.",
  nmls: "NMLS #2282987",
  equal_housing_lender: true,
  location: "San Diego, CA, USA",
  area_served: "United States",
  hours: "24/7",
  disclosures:
    "Rates and programs subject to change without notice. Terms and conditions apply. Equal Housing Lender. NMLS #2282987.",
};

const CONTACT = {
  phone: "858-832-BEST (858-832-2378)",
  phone_tel: "tel:+18588322378",
  toll_free: "855-787-BEST (855-787-2378)",
  toll_free_tel: "tel:+18557872378",
  text: "sms:+18588322378",
  email: "glenn.wilbor@birdrockfunding.com",
  loan_officer: "Glenn Wilbor",
  book_a_call: BOOK_URL,
  apply_online: APP + "/",
  upload_documents: UPLOAD_URL,
};

const GUARANTEE = {
  name: "America's Best Guarantee",
  summary:
    "We will match or beat any competitor's rate and fees on the day you lock. Upload the competing lender's Loan Estimate; if we can't beat it, we write you a check for $500, just for shopping your loan with us.",
  steps: [
    "Get a competing offer: a Loan Estimate from another lender for the same loan program and terms.",
    "Upload it to us: we compare rate, fees and terms side by side, apples to apples.",
    "We match, beat, or pay you: we match or beat it on the day you lock. If we can't, we write you a check for $500.",
  ],
  page: SITE + "/guarantee",
  upload_competing_loan_estimate: UPLOAD_URL,
  fine_print: "See the full terms and conditions on the guarantee page.",
};

// id, category, name, who it's for, application link
const PROGRAMS = [
  ["heloc-ai-equityline", "heloc", "AI EquityLine", "AI-powered HELOC: approved in about an hour and funded in as little as 5 days, for borrowers with good credit and strong equity. No appraisal, no documentation, no Social Security number: just a soft credit pull.", "/heloc/ai-equityline"],
  ["heloc-max-cash", "heloc", "Maximum Cash Availability", "Home equity line with the highest loan-to-value, for borrowers with good credit.", "/heloc/max-cash"],
  ["heloc-stated-income", "heloc", "Stated Income EquityLine", "Home equity line built for self-employed borrowers. No tax returns.", "/heloc/stated-income"],
  ["heloc-lowest-rate", "heloc", "Absolute Lowest Rate", "Lowest-rate home equity line for 720 credit scores and above.", "/heloc/lowest-rate"],
  ["heloc-just-need-money", "heloc", "Just Need The Money", "Equity lines for borrowers with a low credit score.", "/heloc/just-need-money"],
  ["purchase-low-down", "purchase", "Lowest Down Payment", "See what you qualify for with minimal-down-payment purchase programs.", "/purchase/low-down"],
  ["purchase-20-down", "purchase", "20% Down or More", "Bigger down payment, better terms: see what opens up.", "/purchase/20-down"],
  ["purchase-best-rate", "purchase", "Best Rate (I Know I Qualify)", "We shop 48 lenders to find the lowest purchase rate you can get.", "/purchase/best-rate"],
  ["purchase-investor", "purchase", "Real Estate Investor", "Build a plan for financing your first, or next, investment property.", "/purchase/investor"],
  ["cash-out-unlock-equity", "cash-out", "Unlock Home Equity", "Cash-out refinance: convert equity into cash without selling.", "/cash-out/unlock-equity"],
  ["cash-out-best-rate", "cash-out", "Best-Rate Shopping", "We compare 48 lenders to find your lowest cash-out refinance rate.", "/cash-out/best-rate"],
  ["cash-out-fast-funding", "cash-out", "Fast Funding", "Get funded quickly once your loan closes.", "/cash-out/fast-funding"],
  ["cash-out-flexible-use", "cash-out", "Flexible Use", "Renovate, consolidate debt, invest: it's your call.", "/cash-out/flexible-use"],
  ["stated-income-bank-statement", "stated-income", "Bank Statement Loans", "Qualify using bank deposits instead of tax returns.", "/non-qm/bank-statement"],
  ["stated-income-dscr", "stated-income", "Debt Service Coverage Ratio (DSCR) Loans", "Qualify investment properties on cash flow, not personal income.", "/non-qm/dscr"],
  ["stated-income-asset-depletion", "stated-income", "Asset Depletion", "Use assets to qualify, even with limited income.", "/non-qm/asset-depletion"],
  ["stated-income-fast-approval", "stated-income", "Fast Approval", "Flexible underwriting built for non-traditional borrowers.", "/non-qm/fast-approval"],
  ["refinance", "refinance", "Refinance: Better Rate, Shorter Term or Cash Out", "Rate-and-term or cash-out refinance. Pick it as your loan goal on the quick quote form.", "/"],
  ["home-equity-loan-30yr", "heloc", "Home Equity Loan: 30 Yr Fixed", "Fixed-rate second mortgage. Pick it as your loan goal on the quick quote form.", "/"],
  ["reverse-mortgage", "reverse", "Reverse Mortgage", "Reverse mortgage for homeowners. Pick it as your loan goal on the quick quote form.", "/"],
  ["reverse-2nd-mortgage", "reverse", "Reverse 2nd Mortgage", "Reverse mortgage as a second lien. Pick it as your loan goal on the quick quote form.", "/"],
].map(([id, category, name, description, path]) => ({ id, category, name, description, apply_url: APP + path }));

const CATEGORIES = {
  heloc: { name: "HELOC / Home Equity", page: SITE + "/heloc" },
  purchase: { name: "Purchase Loans", page: SITE + "/purchase-loans" },
  "cash-out": { name: "Cash-Out Refinance", page: SITE + "/cash-out-refinance" },
  "stated-income": { name: "Stated Income (Non-QM) Loans", page: SITE + "/non-qm-loans" },
  refinance: { name: "Refinance", page: SITE + "/cash-out-refinance" },
  reverse: { name: "Reverse Mortgages", page: SITE + "/" },
};

const PAGES = {
  home: "/index.html",
  heloc: "/heloc.html",
  purchase: "/purchase-loans.html",
  "cash-out": "/cash-out-refinance.html",
  "stated-income": "/non-qm-loans.html",
  guarantee: "/guarantee.html",
};

const ok = (text, data) => ({ content: [{ type: "text", text }], ...(data ? { structuredContent: data } : {}) });
const ids = PROGRAMS.map((p) => p.id);

const TOOLS = [
  {
    name: "get_company_info",
    title: "About America's Best Lenders",
    description: "Who America's Best Lenders is: what we do, licensing (NMLS), location, hours and required disclosures.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: () => ok(JSON.stringify(COMPANY, null, 2), COMPANY),
  },
  {
    name: "list_loan_programs",
    title: "List loan programs",
    description:
      "List every loan program America's Best Lenders offers (HELOC, purchase, cash-out refinance, Stated Income / non-QM, refinance, reverse), each with who it's for and its online application link. Optionally filter by category.",
    inputSchema: {
      type: "object",
      properties: { category: { type: "string", enum: Object.keys(CATEGORIES), description: "Optional program category." } },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: ({ category } = {}) => {
      const list = category ? PROGRAMS.filter((p) => p.category === category) : PROGRAMS;
      const data = { lenders_shopped: 48, categories: CATEGORIES, programs: list };
      const text = list.map((p) => `- ${p.name} [${p.id}]: ${p.description} Apply: ${p.apply_url}`).join("\n");
      return ok(`We shop 48 lenders. Programs:\n${text}\n\n${COMPANY.disclosures}`, data);
    },
  },
  {
    name: "get_loan_program",
    title: "Loan program details",
    description: "Details and the application link for one loan program, by id (from list_loan_programs).",
    inputSchema: {
      type: "object",
      properties: { program_id: { type: "string", enum: ids } },
      required: ["program_id"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: ({ program_id }) => {
      const p = PROGRAMS.find((x) => x.id === program_id);
      if (!p) throw new RpcError(-32602, "Unknown program_id. Call list_loan_programs for valid ids.");
      const data = { ...p, category_page: CATEGORIES[p.category].page, book_a_call: BOOK_URL, phone: CONTACT.phone };
      return ok(`${p.name}: ${p.description}\nApply online (about 3 minutes, no credit impact): ${p.apply_url}\nLearn more: ${data.category_page}\nTalk to a loan officer: ${CONTACT.phone} or book a call: ${BOOK_URL}`, data);
    },
  },
  {
    name: "get_guarantee",
    title: "America's Best Guarantee",
    description: "Our match-or-beat rate guarantee: we match or beat a competitor's Loan Estimate on the day you lock, or write a $500 check.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: () => ok(`${GUARANTEE.summary}\n${GUARANTEE.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\nUpload a Loan Estimate: ${UPLOAD_URL}\nDetails: ${GUARANTEE.page}`, GUARANTEE),
  },
  {
    name: "get_contact_info",
    title: "Contact America's Best Lenders",
    description: "Phone, text, email, booking and online application links for America's Best Lenders.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: () => ok(Object.entries(CONTACT).map(([k, v]) => `${k}: ${v}`).join("\n"), CONTACT),
  },
  {
    name: "get_page_content",
    title: "Read a website page",
    description: "The current text of a page on americasbestlenders.com.",
    inputSchema: {
      type: "object",
      properties: { page: { type: "string", enum: Object.keys(PAGES) } },
      required: ["page"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: async ({ page }, ctx) => {
      const path = PAGES[page];
      if (!path) throw new RpcError(-32602, "Unknown page.");
      const url = new URL(path, ctx.request.url);
      const res = ctx.env && ctx.env.ASSETS ? await ctx.env.ASSETS.fetch(url) : await fetch(url);
      const html = await res.text();
      const text = htmlToText(html);
      return ok(text.slice(0, 12000), { page, url: SITE + path.replace(/\.html$/, "").replace("/index", "/"), title: (html.match(/<title>([^<]*)/) || [])[1] || "" });
    },
  },
  {
    name: "start_application",
    title: "Start a loan application",
    description:
      "Get the online application link for a borrower. Pass a program_id for a specific program, or leave it out for the general quick quote (about 60 seconds, no credit impact). Give the link to the borrower; the borrower fills it in themselves.",
    inputSchema: {
      type: "object",
      properties: { program_id: { type: "string", enum: ids } },
      additionalProperties: false,
    },
    run: ({ program_id } = {}) => {
      const p = program_id ? PROGRAMS.find((x) => x.id === program_id) : null;
      const url = p ? p.apply_url : APP + "/";
      return ok(`Application link${p ? ` for ${p.name}` : ""}: ${url}\nIt takes about 3 minutes and does not affect credit. Questions: ${CONTACT.phone}.`, { program: p ? p.name : "Quick quote", url });
    },
  },
  {
    name: "upload_documents",
    title: "Upload loan documents",
    description: "Link where a borrower uploads documents (pay stubs, bank statements, insurance, a competing Loan Estimate, etc.).",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ok(`Upload documents securely here: ${UPLOAD_URL}`, { url: UPLOAD_URL }),
  },
  {
    name: "book_call",
    title: "Book a call with a loan officer",
    description: "Link to book a free 30-minute call with Glenn Wilbor, loan officer at America's Best Lenders.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ok(`Book a 30-minute call with Glenn Wilbor: ${BOOK_URL}\nOr call ${CONTACT.phone} (toll-free ${CONTACT.toll_free}).`, { url: BOOK_URL, loan_officer: "Glenn Wilbor", length_minutes: 30 }),
  },
];

class RpcError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<(br|\/p|\/h\d|\/li|\/div|\/section)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&mdash;/g, "—").replace(/&rsquo;|&#8217;/g, "'").replace(/&amp;/g, "&")
    .replace(/&rarr;/g, "→").replace(/&bull;/g, "•").replace(/&#8209;/g, "-").replace(/&[a-z]+;/g, " ")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};
const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS, ...extra } });

async function handleMessage(msg, ctx) {
  const isRequest = msg && msg.jsonrpc === "2.0" && typeof msg.method === "string" && "id" in msg;
  if (!isRequest) return null; // notifications and responses get no reply
  const { id, method, params = {} } = msg;
  try {
    let result;
    switch (method) {
      case "initialize": {
        const asked = params.protocolVersion;
        result = {
          protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions:
            "America's Best Lenders is a mortgage lender (NMLS #2282987, a division of KW Mortgage Enterprises Inc., San Diego CA) that shops 48 lenders for HELOCs, purchase loans, cash-out refinance, Stated Income (non-QM) and reverse mortgages, with a match-or-beat $500 guarantee. Use list_loan_programs to find the right program, then give the borrower the application link from start_application, or book_call / get_contact_info to reach a loan officer. Never quote specific rates; rates are subject to change and depend on the borrower.",
        };
        break;
      }
      case "ping":
        result = {};
        break;
      case "tools/list":
        result = { tools: TOOLS.map(({ run, ...t }) => t) };
        break;
      case "tools/call": {
        const tool = TOOLS.find((t) => t.name === params.name);
        if (!tool) throw new RpcError(-32602, `Unknown tool: ${params.name}`);
        try {
          result = await tool.run(params.arguments || {}, ctx);
        } catch (e) {
          if (e instanceof RpcError) throw e;
          result = { content: [{ type: "text", text: "Sorry, that didn't work: " + e.message }], isError: true };
        }
        break;
      }
      case "resources/list":
        result = { resources: [] };
        break;
      case "prompts/list":
        result = { prompts: [] };
        break;
      default:
        throw new RpcError(-32601, `Method not found: ${method}`);
    }
    return { jsonrpc: "2.0", id, result };
  } catch (e) {
    return { jsonrpc: "2.0", id, error: { code: e.code || -32603, message: e.message } };
  }
}

const INFO_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>America's Best Lenders MCP Server</title><meta name="robots" content="noindex"><style>body{font-family:system-ui,sans-serif;background:#0b1020;color:#e8ecf5;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.55}code{background:#1b2340;padding:2px 6px;border-radius:4px}a{color:#2bb4ee}</style></head><body><h1>America's Best Lenders MCP Server</h1><p>This is the Model Context Protocol endpoint for <a href="${SITE}/">americasbestlenders.com</a>. AI assistants can connect to <code>${SITE}/mcp</code> (Streamable HTTP) to look up our loan programs, the America's Best Guarantee and contact info, and to get application, document upload and booking links.</p><p>Tools: ${TOOLS.map((t) => `<code>${t.name}</code>`).join(" ")}</p><p>People: <a href="${APP}/">apply online</a> or call 858-832-BEST.</p></body></html>`;

export async function onRequest(ctx) {
  const { request } = ctx;
  const method = request.method.toUpperCase();

  if (method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

  if (method === "GET") {
    const accept = request.headers.get("Accept") || "";
    if (accept.includes("text/html"))
      return new Response(INFO_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", ...CORS } });
    // No server-initiated stream; clients should POST.
    return new Response("Method Not Allowed: POST JSON-RPC messages to this endpoint.", { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
  }

  if (method === "DELETE") return new Response(null, { status: 204, headers: CORS });
  if (method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, POST, OPTIONS", ...CORS } });

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }

  const batch = Array.isArray(body);
  const msgs = batch ? body : [body];
  const replies = (await Promise.all(msgs.map((m) => handleMessage(m, ctx)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });

  const isInit = msgs.some((m) => m && m.method === "initialize");
  const extra = isInit ? { "Mcp-Session-Id": crypto.randomUUID() } : {};
  return json(batch ? replies : replies[0], 200, extra);
}
