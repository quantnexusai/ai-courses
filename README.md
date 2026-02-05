# AI Courses

An online course marketplace with Claude AI-powered learning recommendations, instructor analytics, and platform management. Deploy in minutes, no local setup required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fquantnexusai%2Fai-courses&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,ANTHROPIC_API_KEY&envDescription=Get%20keys%20from%20Supabase%20and%20Anthropic&envLink=https%3A%2F%2Fgithub.com%2Fquantnexusai%2Fai-courses%23environment-variables&project-name=ai-courses&repository-name=ai-courses)

## Features

- **Course Marketplace** — Browse, search, and filter courses by category, price, and level
- **Student Dashboard** — Track enrolled courses, progress, wishlist, and messaging
- **Instructor Portal** — Create courses with structured sections and lessons, manage content
- **Admin Panel** — Moderate courses (approve/reject), manage users, configure platform fees
- **Claude AI Integration** — Personalized learning recommendations, instructor analytics, platform health reports
- **Course Learning View** — Split-screen Focus + Marginalia workspace for immersive learning
- **Messaging System** — Direct communication between students and instructors
- **Stripe-Ready** — Payment integration for course purchases with configurable platform commission

## Quick Start

### Step 1: Get Your API Keys

Before deploying, you'll need:
1. **Supabase** — Create a project at [supabase.com](https://supabase.com)
2. **Anthropic** — Get an API key at [console.anthropic.com](https://console.anthropic.com)

### Step 2: Deploy to Vercel

Click the deploy button above and enter your API keys when prompted.

### Step 3: Set Up Database

Run `supabase/schema.sql` in your Supabase SQL Editor.

### Step 4: Done!

Your course marketplace is now fully functional.

## Environment Variables

| Variable | Description | Where to Get It |
|----------|-------------|-----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key | Supabase → Settings → API |
| `ANTHROPIC_API_KEY` | Claude API key | [console.anthropic.com](https://console.anthropic.com) |

## Local Development

For local UI development without API keys, the app includes sample data:
- 6 courses across 6 categories with full curriculum data
- 3 user roles (student, instructor, admin) with sample profiles
- Simulated Claude AI responses for all assistant features
- Demo messaging conversations and enrollment progress

**Note:** This is for development only. Deployment requires valid API keys.

```bash
git clone https://github.com/quantnexusai/ai-courses.git
cd ai-courses
npm install
npm run dev
```

## Design Philosophy: The Modern Lyceum

AI Courses follows the "Modern Lyceum" design philosophy — treating education as ennoblement and each user as a protégé.

- **Canvas** — Cool, crisp white primary background for clinical clarity
- **Parchment** — Aged paper tones for "Deep Work" zones and marginalia
- **Foundation** — Moss green for growth, progress, and academic grounding
- **Catalyst** — Burnt orange for CTAs and "Eureka" action moments
- **DM Serif Display** — Authoritative headings with academic gravitas
- **Inter** — Clean sans-serif for interface and body text

## Tech Stack

Next.js 15 • Tailwind CSS • Supabase • Claude API • Vercel

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development instructions.

## Need Help?

For assistance with deployment, configuration, or customization (MCP servers, AI agents, etc.), contact us at **ari@quantnexus.ai**

## License

MIT License — use freely for personal or commercial projects.
