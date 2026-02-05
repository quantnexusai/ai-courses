# Contributing to AI Courses

## Local Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Getting Started

```bash
# Clone the repository
git clone https://github.com/quantnexusai/ai-courses.git
cd ai-courses

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Local Preview Mode

When no environment variables are configured, the app runs in **local preview mode**:

- Sample data is displayed throughout (courses, users, enrollments)
- Any credentials work for authentication
- Claude AI returns simulated responses
- All features are fully explorable

This is ideal for UI development and exploration without needing API keys.

### Environment Variables

To connect real services, create a `.env.local` file:

```bash
cp .env.example .env.local
```

Fill in your Supabase and Anthropic API keys.

### Database Setup

If using Supabase:

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor
3. Run the contents of `supabase/schema.sql`

## Project Structure

```
src/
├── app/
│   ├── api/claude/       # Claude AI API route
│   ├── dashboard/        # Student dashboard pages
│   ├── instructor/       # Instructor portal pages
│   ├── admin/            # Admin panel pages
│   ├── courses/          # Course catalog, detail, and learning views
│   ├── checkout/         # Course purchase flow
│   ├── profile/          # User profile
│   ├── login/            # Authentication
│   └── ...               # Other pages (about, contact, privacy, terms, etc.)
├── components/
│   ├── Header.tsx        # Site header/navigation
│   ├── Footer.tsx        # Site footer
│   ├── AuthModal.tsx     # Login/signup modal
│   ├── DemoBanner.tsx    # Local preview notification
│   ├── ui/               # Shared UI components
│   └── dashboard/        # Dashboard-specific components
└── lib/
    ├── supabase.ts       # Supabase client
    ├── auth-context.tsx  # Auth state management
    ├── demo-data.ts      # Sample data for local preview
    └── types.ts          # TypeScript types
```

## Code Style

- **TypeScript** throughout
- **Tailwind CSS** for styling — see [STYLE-GUIDE.md](STYLE-GUIDE.md) for the design system
- **Lucide React** for icons
- **Recharts** for charts and data visualization
- **Framer Motion** for animations

## Build & Test

```bash
# Type-check and build
npm run build

# Run development server
npm run dev
```
