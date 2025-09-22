Expense Tracker — Phase 1 (Scaffold + Auth)

This is a Next.js App Router project scaffolded for the expense-tracker demo. Phase 1 includes Supabase client setup, magic-link authentication, and route stubs.

## Getting Started

First, configure environment variables:

1) Copy `.env.local.example` to `.env.local` and set values:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

2) Install dependencies:

```
npm install
```

3) Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000). If authenticated you are redirected to `/dashboard`; otherwise you’ll see a magic-link sign-in form.

Routes added in Phase 1:

- `/` → Auth redirect + magic-link sign-in
- `/dashboard` → Placeholder cards with loading states
- `/transactions`, `/budgets`, `/settings` → Stub pages

Notes:
- UI uses the Supabase anon client only.
- No database schema or writes are implemented in this phase.

## Phase 2 — Expenses CRUD (DB + RLS)

Run the migrations and enable RLS, then seed default categories. You can use the Supabase MCP agent (recommended) by pasting these Agent Instruction Blocks into your IDE agent:

Create tables + RLS

```
<agent-task name="bootstrap-db" intent="migrate" dryRun="false">
  <tool>db.migrate</tool>
  <inputs>{"sql": "<PASTE contents of migrations/000_bootstrap.sql then migrations/010_rls.sql>"}</inputs>
  <success-criteria>
    - Tables exist; RLS enabled; no duplicate constraints.
    - Operation is idempotent (re-running causes no errors).
  </success-criteria>
</agent-task>
```

Seed categories

```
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
```

Manual fallback: Open `/transactions` and click “Seed default categories” (client-side insert via RLS).

Once the schema exists, `/transactions` lets you add, edit, and delete your own expenses. RLS enforces per-user isolation.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
