# CodeAlpha Social Media Platform

A modern, full-stack social networking web application built with Next.js 16, Supabase, and TypeScript. Connect Sphere enables users to create profiles, share posts, follow others, and engage through likes, comments, and real-time notifications — designed for small to mid-scale communities.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)

---

## Overview

Real-Time Chat Application is a web-based social media platform focused on meaningful connections and lightweight interaction. It supports core social networking features without unnecessary bloat, making it ideal as an MVP, college project, or foundation for a scalable social product.

---

## Features

### Core Social Features

* **User Authentication**: Secure email/password login and signup
* **User Profiles**: Custom profile with username, bio, and avatar
* **Post Creation**: Create text-based posts visible to followers
* **Feed System**: View posts from followed users
* **Likes & Comments**: Engage with posts in real time
* **Follow / Unfollow**: Build a personalized social graph
* **User Discovery**: Browse and find other users
* **Notifications**: Alerts for likes, comments, and new followers

### Technical Features

* **Row Level Security (RLS)** for strict data access control
* **Real-Time Updates** using Supabase subscriptions
* **Responsive UI** for desktop and mobile
* **Type-Safe Data Layer** with TypeScript
* **Optimistic UI Updates** for smooth interaction
* **Session Persistence** with automatic refresh

---

## Tech Stack

* **Framework**: Next.js 16 (App Router)
* **Language**: TypeScript
* **Database**: Supabase (PostgreSQL)
* **Authentication**: Supabase Auth
* **Real-Time**: Supabase Realtime
* **Styling**: Tailwind CSS v4
* **UI Components**: shadcn/ui
* **Icons**: Lucide React

---

## Prerequisites

You need the following **before running this project**:

* Node.js 18+
* npm / yarn / pnpm
* Supabase account

If any of these are missing, the app will not function correctly.

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/DeepakBaviskar/PRODIGY_FS_05.git
cd PRODIGY_FS_05
```

---

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

---

### 3. Supabase Setup

#### Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Copy:

   * Project URL
   * Anon public key

---

#### Database Tables

Run the following in **Supabase SQL Editor**.

##### `profiles`

```sql
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  bio text,
  avatar_url text,
  created_at timestamp default now()
);
```

##### `posts`

```sql
create table posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  content text not null,
  created_at timestamp default now()
);
```

##### `comments`

```sql
create table comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  user_id uuid references profiles(id),
  content text not null,
  created_at timestamp default now()
);
```

##### `likes`

```sql
create table likes (
  user_id uuid references profiles(id),
  post_id uuid references posts(id),
  primary key (user_id, post_id)
);
```

##### `followers`

```sql
create table followers (
  follower_id uuid references profiles(id),
  following_id uuid references profiles(id),
  primary key (follower_id, following_id)
);
```

---

### 4. Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
```

Restart the dev server after adding these.

---

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
connect-sphere/
├── app/
│   ├── auth/               # Login / Signup
│   ├── profile/            # User profiles
│   ├── feed/               # Post feed
│   ├── post/               # Create & view posts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── post-card.tsx
│   ├── comment-list.tsx
│   ├── user-card.tsx
│   └── ui/
├── lib/
│   ├── supabase/
│   ├── hooks/
│   └── utils.ts
├── middleware.ts
├── next.config.mjs
└── package.json
```

---

## Security Model

* RLS enabled on all tables
* Users can only modify their own content
* Followers data protected from unauthorized writes
* Auth handled fully by Supabase
* No sensitive data exposed client-side

This is **not optional** — it’s fundamental.

---

## Deployment

### Deploy with Vercel

1. Push repository to GitHub
2. Import into Vercel
3. Add environment variables
4. Deploy

After deployment:

* Update Supabase **Site URL**
* Add redirect URLs for auth

---

## Troubleshooting

### Posts Not Appearing

* RLS policies not configured
* User not authenticated

### Likes Not Updating

* Missing real-time subscription
* Duplicate primary key violation

### Auth Redirect Issues

* Supabase redirect URLs misconfigured

---

## Roadmap

* [ ] Image & media posts
* [ ] Post sharing
* [ ] User blocking
* [ ] Profile verification
* [ ] Hashtags & trending posts
* [ ] Direct messaging
* [ ] Push notifications
* [ ] Mobile app version

---

## License

MIT License

---

**Built with ❤️ using Next.js and Supabase**
