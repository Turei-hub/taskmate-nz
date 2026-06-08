# TaskMate NZ — Claude Code Context

## What this is
A hyperlocal skill-sharing platform for New Zealand.
Kiwis post tasks → local Taskers make offers → job gets done → payment released.

## Stack
- React + Vite + Tailwind CSS
- Supabase (auth, Postgres, storage, RLS)
- Stripe (escrow payments)
- SendGrid (email notifications)
- Vercel (deployment)

## Design
- Dark theme: bg #0a0e1a, surface #111827, border #1e293b
- Gold accent: #f0c060
- Fonts: Sora (body), JetBrains Mono (labels)
- Mobile-first

## Key Rules
- Think before coding — plan first
- Keep changes surgical — don't touch unrelated code
- Always use Supabase RLS — never expose data without auth checks
- Use Supabase storage for all file uploads
- Stripe handles all money — never store card details

## DB Tables
users, categories, tasks, offers, verifications, reviews,
tasker_skills, payments, messages, notifications

## Env Vars (never commit)
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
VITE_STRIPE_PUBLISHABLE_KEY
