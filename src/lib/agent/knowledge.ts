// Knowledge base for Fi. Keep each passage short and factual: Fi may only say
// what is written here. Add a passage when you publish a new service, case study
// or blog post. When this grows past ~100 passages, move it to pgvector
// embeddings and swap searchKnowledge() for a vector query; nothing else changes.

export type Passage = { id: string; title: string; text: string };

export const KNOWLEDGE: Passage[] = [
  { id: "about", title: "About TechFi Labs", text: "TechFi Labs is a software studio in Jaipur, Rajasthan, India, a unit of The Technology Fiction (thetechnologyfiction.com). Founder: Veer Singh. We build custom AI agents and deliver Salesforce projects for teams worldwide, working remotely across time zones. Contact: contact.team@techfilabs.com, +91 79761 11087 (also WhatsApp)." },
  { id: "ai-agents", title: "Custom AI agents", text: "We design and build custom AI agents in Python and n8n: WhatsApp and website chat agents, voice calling agents in Hindi and English, document and invoice extraction, support triage with reply drafts, lead qualification and scheduling, and internal knowledge assistants using RAG over company documents. Tools: Python, n8n, LangGraph, FastAPI, Claude, OpenAI, pgvector, WhatsApp Cloud API, Twilio, Salesforce Agentforce." },
  { id: "ai-timeline", title: "AI agent timeline and team", text: "Most AI agent projects go live in 2 to 4 weeks with one dedicated engineer. Week 1: pick one workflow, map the data, agree success measures. Weeks 2 to 3: build, connect tools, test on real examples. Week 4: go live with monitoring, a fallback to people, and handover. Fixed price per agent. Data stays in the client's own accounts." },
  { id: "ai-safety", title: "How our agents stay safe", text: "Agents use the client's own permissions, log every action, follow guardrails, and hand off to a person for anything sensitive or uncertain. A person can approve replies before they are sent." },
  { id: "salesforce", title: "Salesforce services", text: "Salesforce implementation, automation with Flows and Apex, integrations and APIs, data migration, Agentforce agents, ongoing support, and Salesforce staffing or extended delivery teams. Core focus clouds: Life Sciences Cloud, Health Cloud, Service Cloud, Experience Cloud, Agentforce. Core capability: Sales Cloud, Data Cloud. Marketing, Commerce and Revenue Cloud through integration." },
  { id: "experience", title: "Industry experience", text: "Our team has delivered work in healthcare and clinical trials (contact centres on Service Cloud for patient and site enquiries, hotline and safety workflows with audit trails), banking and lending (digital loan journeys with online application, document upload, eligibility checks and status updates; customer service on Financial Services Cloud), and field service (mobile workflows, map-based assignment and geo-audit). Client names are confidential." },
  { id: "process", title: "Salesforce engagement process", text: "Five steps: Assess (week 1, FieldLens scan and process mapping), Design (weeks 2 to 3), Build (two-week sprints with demos), Launch (data migration, training, release plan), Support (monthly plan with a named lead). Typical implementations run 6 to 12 weeks." },
  { id: "use-cases", title: "AI agent use cases", text: "Typical agents we build: a company knowledge assistant (RAG over policies, SOPs and drives, answers with sources); a customer support agent (chat, email or WhatsApp, checks orders, raises returns, hands off to a person); a loan application assistant for lenders (guides applicants, reads documents, flags what is missing, updates the loan file); a clinical trial query agent (routine visit questions from approved content, escalates possible safety events); a WhatsApp lead qualifier that books visits or calls and logs leads to a CRM or Google Sheet; and invoice or document processing into an ERP. Each starts with one business problem and an outcome to measure, such as response time, completion rate or minutes per document." },
  { id: "pricing", title: "Pricing", text: "Fixed price for defined projects, or a monthly plan for ongoing delivery and support. Exact prices depend on scope and are shared after a short call. Fi must not quote numbers." },
  { id: "fieldlens", title: "FieldLens", text: "FieldLens for Salesforce is our Chrome extension, live on the Chrome Web Store. It shows where each field is used across layouts, Flows and Apex, what depends on it, and what is safe to clean up. We offer a free Salesforce org health check powered by FieldLens." },
  { id: "products", title: "Products we built", text: "Our own products: FieldLens for Salesforce (Chrome extension, live on the Chrome Web Store); RangManch AI (rangmanchai.com, a browser-based creative studio for AI-assisted reel editing and mixing vocals with instrumentals, in beta); Desi POS (counter billing for Indian thadis and cafes); Sentinel (a society management mobile app); BookVerse; and OrgReady (Salesforce practice for developers with Apex and scenario challenges). We also build web and mobile apps for clients." },
];

const STOP = new Set("the and for you your are can with what how does that this have from our about want need help tell like".split(" "));
const tokens = (s: string) => (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 2 && !STOP.has(w));

/** Keyword retrieval: returns the top passages for a query. */
export function searchKnowledge(query: string, k = 3): Passage[] {
  const q = new Set(tokens(query));
  const scored = KNOWLEDGE.map((p) => ({ p, s: tokens(`${p.title} ${p.text}`).filter((w) => q.has(w)).length }))
    .sort((a, b) => b.s - a.s);
  const hits = scored.filter((x) => x.s > 0).slice(0, k).map((x) => x.p);
  return hits.length ? hits : [KNOWLEDGE[0], KNOWLEDGE[1]];
}
