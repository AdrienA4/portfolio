# portfolio

Personal portfolio built with Next.js, Tailwind CSS, and shadcn/ui.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment

The unique visitor counter uses a free Upstash Redis database.

1. Create a database at [console.upstash.com](https://console.upstash.com).
2. Copy the REST URL and token into `.env.local`:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. Optionally set `VISITOR_HASH_SALT` to a random string.

Without these variables the counter stays disabled and displays `—`.

Battery reporting uses the same Upstash Redis database. Set `BATTERY_TOKEN` to
a private, randomly generated bearer token in `.env.local` and in your Vercel
project's Environment Variables. Keep the token secret; send it in the
`Authorization: Bearer <BATTERY_TOKEN>` header when posting battery data.

## Scripts

```bash
npm run dev        # start development
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run format     # prettier
```
