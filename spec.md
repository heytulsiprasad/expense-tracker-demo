Expense Tracker — Agentic Demo (Supabase MCP)

Lean application spec + developer handoff.

Goal: Ship a small but impressive expense-tracker that showcases agentic development via the Supabase MCP server. The agent will perform schema creation, seeding, CSV import mapping, receipt OCR invocation, and cron setup; the UI remains intentionally minimal.

⸻

1) High-level Overview
	•	User value: Track monthly expenses, set budget, visualize spend by category, optionally scan receipts.
	•	Demo value: Show an IDE agent (Cursor/Claude/Gemini CLI) using MCP tools to autonomously:
	1.	Create Postgres schema + RLS (secure, idempotent).
	2.	Seed defaults (categories, demo transactions).
	3.	Bulk-import a CSV with header mapping.
	4.	Call an Edge Function for receipt OCR and pre-fill forms.
	5.	Schedule a monthly rollover cron.

⸻

2) Phased Delivery Plan — Incremental Shippable Milestones

- [x] Phase 1 — Bare Bones (scaffold + auth)
	•	Scope: Next.js app shell with Supabase client, magic-link auth, and route scaffolds; no DB writes yet.
	•	UI: / → auth redirect, /dashboard placeholder cards; /transactions, /budgets, /settings stub pages.
	•	Infra: .env configured; anon client only; receipts bucket can be created later.
	•	Ship criteria: User can sign in and see basic dashboard skeleton with loading states; no data persisted.

- [x] Phase 2 — Expenses CRUD (core DB + RLS)
	•	Scope: Create core schema (profiles, categories, transactions) with RLS; seed default categories; CRUD for transactions.
	•	UI: /transactions table + modal form (add/edit/delete); category select; date, amount, note, merchant.
	•	Agent: T1 Bootstrap DB (migration + RLS); T2 Seed Defaults.
	•	Ship criteria: Authenticated user can create/read/update/delete their own expenses; RLS enforces isolation.

- [x] Phase 3 — Budgets + Dashboard (charts)
	•	Scope: Add budgets table; compute month-to-date spend; render budget progress + category donut; light realtime refetch on insert.
	•	UI: /budgets to set current month budget; /dashboard shows progress bar, donut by category, latest 5 tx, small coach tip.
	•	Ship criteria: Budget settable and reflected on dashboard; charts render client-side without blocking.

- [ ] Phase 4 — CSV Import (preview → commit)
	•	Scope: Public temp upload of CSV, preview header mapping, validate sample rows, then batch insert on confirm.
	•	API: POST /api/import → preview, then commit with {confirm:true}; storage path receipts/tmp/<uuid>.csv.
	•	Agent: T3 CSV Import (mapping + batched inserts with transaction/rollback).
	•	Ship criteria: User can import a CSV, see preview counts, and commit valid rows safely.

- [ ] Phase 5 — Receipt OCR (prefill)
	•	Scope: Edge Function parse-receipt; upload receipt, get public URL, invoke OCR to prefill amount/date/merchant.
	•	API: POST /api/receipt/prepare → returns { publicUrl } for uploaded object.
	•	Agent: T4 Receipt OCR (fn.invoke parse-receipt).
	•	Ship criteria: Uploading a receipt suggests prefilled fields in the add-transaction form.

- [ ] Phase 6 — Monthly Rollover (cron) + Insights 
	•	Scope: Edge Function monthly-rollover; schedule cron (0 3 1 * *); compute lightweight insights (e.g., top merchant, variance vs last month).
	•	Agent: T5 Schedule Rollover.
	•	Ship criteria: Cron visible in Supabase; prior month closed and basic insights displayed on dashboard.

- [ ] Phase 7 — Settings + Export + Polish
	•	Scope: Category manager (CRUD), export CSV, currency setting; agent audit logging; strengthen error handling and empty states.
	•	UI: /settings for category CRUD and export; polish forms with zod; subscribe to inserts for toast + refetch.
	•	Ship criteria: Settings and export work reliably; DoD checklist mostly green.

- [ ] Phase 8 — Optional/Nice-to-have
	•	Scope: Per-category budget allocations, category auto-suggest (LLM), vector search on notes/merchants, PWA install + offline draft.
	•	Agent: T6 Insights (optional) and any AI-assisted classification.
	•	Ship criteria: Non-blocking enhancements; demo-ready if time permits.

Notes
	•	Each phase is independently demoable and safe to re-run via agentic tasks.
	•	Frontend remains minimal by design; the agent work (migrations, functions, cron, imports) is the star of the demo.

⸻

3) Tech Stack (demo-optimized)
	•	Frontend: Next.js 15 (App Router) + TypeScript + Shadcn/UI + Tailwind + TanStack Query.
	•	Data/Backend: Supabase (Postgres, Auth, Storage, Realtime, Edge Functions, Cron/Scheduler).
	•	Auth: Supabase Auth (magic link UI for speed); Profiles table mirrors auth.users.
	•	Charts: Recharts (donut + progress bar).
	•	Agent: Supabase MCP server exposed to IDE agent; tools: db.migrate, db.seed, db.sql, storage.upload, fn.invoke, cron.schedule, optional ai.embed.

⸻

4) Architecture (at a glance)

[Next.js App]
  ├─ UI (shadcn) + TanStack Query
  ├─ API routes for import/orchestration (server actions ok)
  └─ Supabase client (anon key)

[Supabase]
  ├─ Postgres: tables + RLS
  ├─ Auth: magic link
  ├─ Storage: `receipts` bucket
  ├─ Edge Functions: `parse-receipt`, `monthly-rollover`
  └─ Realtime: tx insert notifications

[MCP Agent]
  └─ Tools: db.migrate/seed/sql, fn.invoke, cron.schedule, storage.upload


⸻

5) Data Model

Tables
	•	profiles(id uuid pk, email text unique, created_at tstz) — one row per user.
	•	categories(id uuid pk, user_id uuid, name text, emoji text, is_default bool)
	•	transactions(id uuid pk, user_id uuid, category_id uuid, amount numeric(12,2), currency text default 'INR', note text, txn_date date, merchant text, receipt_url text, created_at tstz)
	•	budgets(id uuid pk, user_id uuid, month date, amount numeric(12,2))
	•	(Optional) budget_allocations(id uuid pk, user_id uuid, category_id uuid, month date, amount numeric(12,2))

SQL Migration (idempotent)

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  name text not null,
  emoji text default '💸',
  is_default boolean default false,
  unique(user_id, name)
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  category_id uuid references categories(id),
  amount numeric(12,2) not null check (amount > 0),
  currency text default 'INR',
  note text,
  txn_date date not null default current_date,
  merchant text,
  receipt_url text,
  created_at timestamptz default now()
);

create table if not exists budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  month date not null,
  amount numeric(12,2) not null,
  unique(user_id, month)
);

RLS Policies

alter table categories enable row level security;
alter table transactions enable row level security;
alter table budgets enable row level security;

create policy "own rows" on categories
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own rows" on transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own rows" on budgets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);


⸻

6) Edge Functions
	•	parse-receipt (TypeScript)
	•	Input: { publicUrl: string }
	•	Output: { amount?: number, date?: string, merchant?: string, categoryGuess?: string }
	•	Notes: Use a lightweight OCR lib; return best-effort fields, don’t write DB.
	•	monthly-rollover (TypeScript)
	•	Close previous month, compute small insights, reset default budgets if needed.
	•	Invoked by cron 0 3 1 * * (1st of month 03:00).

⸻

7) UI / Routes
	•	/ → redirect to /dashboard if authenticated.
	•	/dashboard → This month spend vs budget (progress), category donut, 5 latest tx, “coach tip”.
	•	/transactions → Table (date, merchant, category, amount, note). Modal to add tx. Upload receipt.
	•	/budgets → Set month budget; optional per-category allocations later.
	•	/settings → Category manager (CRUD), export CSV, currency.

Component notes:
	•	Use shadcn Table, Dialog, Select, Input, DatePicker; keep forms minimal.
	•	Realtime subscribe to transactions inserts for a toast + refetch list.

⸻

8) CSV Import Flow
	1.	User drops CSV → upload to receipts/tmp/<uuid>.csv (public temp).
	2.	Backend (API route or server action) calls MCP db.bulk_import (see tag below) with a proposed mapping.
	3.	Agent reads header row, proposes mapping → returns preview counts.
	4.	On confirm, agent performs batched inserts via db.sql.

⸻

9) Agent-Exposed Tasks (what the IDE agent does)

Use the Agent Instruction Blocks (next section) to trigger predictable behavior.
	•	T1: Bootstrap DB → run migration SQL and RLS; create storage bucket.
	•	T2: Seed Defaults → insert ~6 categories for current user.
	•	T3: CSV Import → inspect header, map columns, validate sample rows, bulk insert.
	•	T4: Receipt OCR → call parse-receipt with public URL; return parsed fields.
	•	T5: Schedule Rollover → create cron for monthly-rollover.
	•	T6 (optional): Insights → compute Top merchants, drift vs last month.

⸻

10) Agent Instruction Blocks — Text Tag Structure

Use XML-like blocks so humans and tools can scan reliably. The agent should parse these blocks and execute in order.

Spec

<agent-task name="string" intent="migrate|seed|import|ocr|cron|sql|other" dryRun="true|false">
  <tool>db.migrate|db.seed|db.sql|fn.invoke|cron.schedule|storage.upload</tool>
  <inputs>
    <!-- Freeform JSON goes here (keep it compact). -->
  </inputs>
  <success-criteria>
    - bullet points the agent must satisfy
  </success-criteria>
  <rollback>
    - (optional) how to revert on failure
  </rollback>
</agent-task>

Examples

Create tables + RLS

<agent-task name="bootstrap-db" intent="migrate" dryRun="false">
  <tool>db.migrate</tool>
  <inputs>{"sql": "<PASTE_SQL_FROM_SECTION_5>"}</inputs>
  <success-criteria>
    - Tables exist; RLS enabled; no duplicate constraints.
    - Operation is idempotent (re-running causes no errors).
  </success-criteria>
</agent-task>

Seed categories

<agent-task name="seed-default-categories" intent="seed" dryRun="false">
  <tool>db.seed</tool>
  <inputs>{
    "table": "categories",
    "rows": [
      {"user_id": "$auth.uid", "name": "Food",      "emoji": "🍲", "is_default": true},
      {"user_id": "$auth.uid", "name": "Transport", "emoji": "🛵", "is_default": true},
      {"user_id": "$auth.uid", "name": "Bills",     "emoji": "💡", "is_default": true},
      {"user_id": "$auth.uid", "name": "Fun",       "emoji": "🎉", "is_default": true},
      {"user_id": "$auth.uid", "name": "Shopping",  "emoji": "🛍️", "is_default": true},
      {"user_id": "$auth.uid", "name": "Other",     "emoji": "📦", "is_default": true}
    ]
  }</inputs>
  <success-criteria>
    - 6 rows inserted or already present (unique on user_id,name).
  </success-criteria>
</agent-task>

Schedule monthly rollover

<agent-task name="schedule-monthly-rollover" intent="cron" dryRun="false">
  <tool>cron.schedule</tool>
  <inputs>{"name":"monthly-rollover","every":"0 3 1 * *","fn":"monthly-rollover"}</inputs>
  <success-criteria>
    - Cron job exists and is visible in Supabase dashboard.
  </success-criteria>
</agent-task>

CSV bulk import (from storage)

<agent-task name="import-csv" intent="import" dryRun="true">
  <tool>db.sql</tool>
  <inputs>{
    "fromStorage": {"bucket": "receipts", "key": "tmp/<FILE_UUID>.csv"},
    "mapping": {"date":"txn_date","amount":"amount","merchant":"merchant","note":"note","category":"category_name"},
    "onMissingCategory": "create"
  }</inputs>
  <success-criteria>
    - Preview row count and inferred mapping returned first.
    - On confirm, rows inserted in batches of ≤ 500.
  </success-criteria>
  <rollback>
    - Wrap inserts in a transaction; on failure, rollback.
  </rollback>
</agent-task>

Receipt OCR call

<agent-task name="parse-receipt" intent="ocr" dryRun="false">
  <tool>fn.invoke</tool>
  <inputs>{"name":"parse-receipt","payload":{"publicUrl":"<PUBLIC_URL>"}}</inputs>
  <success-criteria>
    - Returns amount/date/merchant if visible; categoryGuess optional.
  </success-criteria>
</agent-task>

Note: These blocks can live in PR descriptions, tasks, or docs. The agent scans for <agent-task ...> to build and execute a plan. Keep inputs under ~200 lines.

⸻

11) API Contracts (minimal)
	•	POST /api/import → body { fileKey, mapping? } → returns preview then commits on {confirm:true}.
	•	POST /api/receipt/prepare → body { fileName } → returns { publicUrl } (after upload), then UI calls agent parse-receipt.

All server routes must verify user session via Supabase auth helpers.

⸻

12) Definition of Done (acceptance)
	- [x] SQL migrations & RLS checked in; re-runnable without error.
	- [ ] parse-receipt + monthly-rollover functions deployed.
	- [x] UI routes: /dashboard, /transactions, /budgets, /settings functional.
	- [ ] CSV import supports preview + confirmed write; handles basic INR formatting.
	- [ ] Realtime toast on new transaction; charts render without blocking. (Realtime refetch implemented)
	- [x] README: Re-run demo in 5 minutes with copy-pasteable agent blocks.

⸻

13) Setup & Env
	•	Supabase project with keys:
	•	SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
	•	Bucket receipts (public)
	•	Next.js .env.local:

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY= # only used by MCP server

	•	MCP client snippet (Cursor/Claude/Gemini CLI):

{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["@supabase/mcp", "start"],
      "env": {
        "SUPABASE_URL": "https://<project>.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "<service_role>",
        "SUPABASE_ANON_KEY": "<anon>",
        "SUPABASE_STORAGE_BUCKET": "receipts"
      }
    }
  }
}


⸻

14) Project Structure (suggested)

app/
  (dashboard)/
    dashboard/page.tsx
    transactions/page.tsx
    budgets/page.tsx
    settings/page.tsx
  api/
    import/route.ts
    receipt/prepare/route.ts
components/
  charts/CategoryDonut.tsx
  BudgetProgress.tsx
  TxTable.tsx
lib/
  supabaseClient.ts
  types.ts
  csv.ts
edge-functions/
  parse-receipt/index.ts
  monthly-rollover/index.ts
migrations/
  000_bootstrap.sql
  010_rls.sql
README.md


⸻

15) Coding Notes
	•	Keep forms controlled; use zod for client validation.
	•	Use TanStack Query for all data fetching; key by ['transactions', month] etc.
	•	Disable SSR for charts to simplify; suspense boundaries around data cards.
	•	Strict TypeScript; ESLint + Prettier defaults.

⸻

16) Testing / Demo Guardrails
	•	Dry-run CSV mapping first; refuse writes if >5% rows invalid.
	•	Ensure migrations are idempotent; if not exists + unique constraints.
	•	Use service role only within MCP context; UI uses anon only.
	•	Log each MCP action to agent_audit(tool, payload_hash, ms, result).

⸻

17) Presenter Script (optional)
	•	“Describe intent → agent picks tools.”
	•	“Idempotent migrations & logged actions → safe to re-run on stage.”
	•	“Everything the agent changed appears as code (migrations/functions). Auditable automation, not magic.”

⸻

18) Backlog (nice-to-have)
	•	Category auto-suggest (LLM classify notes/merchant).
	•	Vector search on notes/merchants for similarity.
	•	PWA install + basic offline draft for new tx.
