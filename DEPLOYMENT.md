# Deployment Guide

## Local Development

### With Node.js

```bash
npm install
npm run dev
```

Visit http://localhost:3000

### With Docker

```bash
docker build -t english-club .
docker run -p 3000:3000 english-club
```

Or with docker-compose:

```bash
docker-compose up
```

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel (Recommended for DevOps)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import project from GitHub
4. Vercel automatically deploys on every push
5. Environment variables can be set in Vercel dashboard

### Benefits:
- Zero configuration
- Automatic HTTPS
- Global CDN
- Automatic rollbacks
- CI/CD pipeline included

## Deploy with Docker to Cloud

### AWS (ECS/Fargate)

```bash
aws ecr create-repository --repository-name english-club
docker tag english-club:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/english-club:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/english-club:latest
```

### Google Cloud Run

```bash
gcloud run deploy english-club --source . --platform managed
```

### DigitalOcean App Platform

Connect GitHub repo → auto-deploys on push

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://api.englishclub.app
FIREBASE_API_KEY=xxx
FIREBASE_PROJECT_ID=xxx
```

## Monitoring

Once deployed, monitor:
- **Vercel**: Built-in analytics dashboard
- **Cloud providers**: CloudWatch, Cloud Monitoring
- **Application**: Add Sentry for error tracking

## CI/CD Pipeline Example (GitHub Actions)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Next: Firebase Setup

When ready to add backend:

1. Create Firebase project at [firebase.google.com](https://firebase.google.com)
2. Install Firebase SDK:
   ```bash
   npm install firebase
   ```
3. Create `.env.local` with Firebase config
4. Update `app/lib/data.ts` to use Firebase instead of hardcoded data

See README.md for more info.
