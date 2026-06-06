# BookClub Platform API

Express and MongoDB API powering the BookClub public website and CMS.

## Live API

[https://bookclub-api-one.vercel.app/api/status](https://bookclub-api-one.vercel.app/api/status)

## Features

- Reader registration, login, profiles, roles, and password resets
- Books, categories, libraries, members, and reviews
- Book clubs, membership, meetings, and discussions
- Reservations, borrowing, returns, and renewals
- CMS content and dashboard analytics
- Amazon catalog import, Cloudinary upload, and SMTP integration points
- Serverless-safe MongoDB connection caching

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Required environment variables:

```text
MONGO_URI=
JWT_SECRET=
CORS_ORIGINS=http://localhost:3000
```

Optional Amazon, Cloudinary, and SMTP variables are documented in `.env.example`.

## Verification

```bash
npm test
```

The frontend repository is deployed at:

[https://bookclub-platform-dusky.vercel.app](https://bookclub-platform-dusky.vercel.app)
