# AI SMB Automation Backend

A production-ready Node.js + TypeScript starter for AI-powered SMB automation workloads.

## Features

- Express API with modular routing and controllers
- Invoice summarization and reply template generation powered by OpenAI
- Zod validation, centralized logging, and error handling
- Security middleware (Helmet, CORS) and rate limiting
- Prettier + ESLint for consistent formatting

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env` and provide real values.

   ```bash
   cp .env.example .env
   ```

3. **Run in development**

   ```bash
   npm run dev
   ```

4. **Build and start**

   ```bash
   npm run build
   npm start
   ```

## API

- `POST /api/invoice/summarize` → `{ summary: string }`
- `POST /api/email/reply-template` → `{ template: string }`
- `GET /api/health` → `{ status: 'ok', timestamp: number }`

Each POST endpoint expects JSON bodies:

```json
{ "text": "..." }
{ "context": "..." }
```

## Scripts

- `npm run dev` – start Nodemon + ts-node development server
- `npm run build` – emit production build to `dist`
- `npm start` – run compiled server
- `npm run lint` – check code style with ESLint
- `npm run format` – format files using Prettier

## Project Structure

```
src/
  config/
  controllers/
  routes/
  services/
  utils/
```

Extend services and controllers to add more AI-powered automations quickly.
