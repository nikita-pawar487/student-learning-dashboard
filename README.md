# LearnOS — Next-Gen Student Dashboard

A high-fidelity, animated student dashboard built with Next.js 15, Supabase, Framer Motion, and Tailwind CSS.

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/learning-dashboard.git
cd learning-dashboard
npm install
```

### 2. Set Up Supabase

#### A. Create a free project
Go to [supabase.com](https://supabase.com) → New Project → choose a name and region.

#### B. Create the `courses` table
In the Supabase dashboard → **SQL Editor**, paste and run:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Atom'),
  ('TypeScript Deep Dive', 42, 'Code2'),
  ('System Design Fundamentals', 88, 'Network'),
  ('Database Engineering', 30, 'Database');
```

> **Icon names** must be valid [Lucide React](https://lucide.dev/icons/) component names (PascalCase).

#### C. Get your API keys
Supabase Dashboard → **Settings** → **API**:
- Copy `Project URL`
- Copy `anon / public` key

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Architecture

### Server / Client Component Split

This project follows the **React Server Components (RSC)** pattern precisely:

| Component | Type | Reason |
|-----------|------|--------|
| `app/page.tsx` | **Server** | Orchestrates Suspense boundaries; no client state needed |
| `CoursesDataFetcher` | **Server** | Async Supabase fetch — must run on server |
| `DashboardShell` | **Server** | Pure layout, no interactivity |
| `Skeletons` | **Server** | Static markup, no JS needed |
| `Sidebar` | **Client** | Collapse toggle, active nav state, Framer Motion layout animations |
| `BentoTile` | **Client** | `whileHover` Framer Motion interactions |
| `HeroTile` | **Client** | Framer Motion entrance variant |
| `ActivityTile` | **Client** | Framer Motion staggered cell animations |
| `CourseCard` | **Client** | Animated progress bar (useAnimation + useInView) |
| `AnimatedProgressBar` | **Client** | useEffect + useInView for scroll-triggered animation |

**Key insight**: The data fetch (`CoursesDataFetcher`) is a separate async Server Component so that `<Suspense>` works correctly — Next.js can stream the shell immediately while the DB query runs.

### Data Flow

```
page.tsx (Server)
  └── DashboardShell (Server) — layout only
        └── DashboardGrid (Client) — Framer Motion stagger container
              ├── HeroTile (Client) — static greeting + streak
              ├── <Suspense fallback={<CoursesSkeleton />}>
              │     └── CoursesDataFetcher (Server, async)
              │           └── CoursesSection (Client) → CourseCard[]
              └── ActivityTile (Client) — mock contribution graph
```

### Supabase Security
- Credentials live in `.env.local` — never committed (see `.gitignore`)
- The server client (`src/lib/supabase.ts`) is only ever imported in Server Components / Route Handlers — the anon key is never bundled into client JS
- `.env.example` documents required variables without exposing values

---

## 🎨 Animation Architecture

All animations use **transform and opacity exclusively** — no layout-triggering properties — ensuring zero layout shifts.

| Interaction | Technique |
|-------------|-----------|
| Page entrance | `motion.div` with `variants` + `staggerChildren` |
| Tile hover | `whileHover: { scale: 1.015 }` with spring physics (`stiffness: 300, damping: 20`) |
| Sidebar nav highlight | `layoutId="nav-active-pill"` — Framer Motion shared layout animation |
| Progress bar fill | `useAnimation` triggered by `useInView` — animates on scroll into view |
| Activity grid cells | Staggered `scale` + `opacity` with index-based delay |
| Sidebar collapse | `motion.nav` animating `width` with spring |

---

## 📱 Responsive Behaviour

| Breakpoint | Sidebar | Grid |
|------------|---------|------|
| `< 768px` (mobile) | Hidden → Bottom navigation bar | Single column |
| `768–1024px` (tablet) | Collapsible icon-only mode | 2 columns |
| `> 1024px` (desktop) | Full labels visible | 3-column Bento |

---

## 🚢 Deployment (Vercel)

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy — Vercel auto-detects Next.js

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, dark mode class
│   ├── page.tsx            # Dashboard page (Server Component)
│   ├── loading.tsx         # Route-level loading UI
│   └── globals.css         # Tailwind base + custom CSS
├── components/
│   ├── dashboard/
│   │   ├── DashboardShell.tsx   # Layout wrapper
│   │   ├── DashboardGrid.tsx    # Bento grid container
│   │   ├── HeroTile.tsx         # Greeting + streak stats
│   │   ├── ActivityTile.tsx     # Contribution graph
│   │   ├── CoursesSection.tsx   # Grid of course cards
│   │   └── CourseCard.tsx       # Individual course tile
│   ├── sidebar/
│   │   └── Sidebar.tsx          # Desktop sidebar + mobile bottom nav
│   └── ui/
│       ├── BentoTile.tsx        # Reusable animated tile wrapper
│       ├── AnimatedProgressBar.tsx
│       └── Skeletons.tsx        # Loading skeleton components
├── lib/
│   ├── supabase.ts         # Server-side Supabase client
│   └── utils.ts            # cn(), activity data helpers
└── types/
    └── index.ts            # TypeScript interfaces
```
