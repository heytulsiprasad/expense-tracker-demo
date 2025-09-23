# Expense Tracker

A modern expense tracking application built with Next.js 15, Supabase, and shadcn/ui components.

## Features

✅ **Authentication** - Magic link authentication via Supabase
✅ **Modern UI** - Built with shadcn/ui components and Tailwind CSS
✅ **Dashboard** - Overview with spending analytics and charts
✅ **Transactions** - Full CRUD operations for expense tracking
✅ **Categories** - Customizable expense categories with emojis
✅ **RLS Security** - Row Level Security for user data isolation

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database:** Supabase (PostgreSQL)
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Charts:** Recharts via shadcn/ui
- **Authentication:** Supabase Auth

## Getting Started

1. **Setup Environment Variables**
   ```bash
   cp .env.local.example .env.local
   ```
   Add your Supabase credentials to `.env.local`

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Run Development Server**
   ```bash
   pnpm dev
   ```

4. **Setup Database** (if not already done)
   - Run migrations in `migrations/` folder
   - Seed default categories

## Routes

- `/` - Landing page with authentication
- `/dashboard` - Main dashboard with spending overview
- `/transactions` - Manage expenses and income
- `/budgets` - Budget management (coming soon)
- `/settings` - User settings (coming soon)

## Database Schema

The app uses the following main tables:
- `categories` - Expense categories with emojis
- `transactions` - User transactions with amounts and dates
- Row Level Security (RLS) policies ensure data isolation

## Development

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## License

MIT
