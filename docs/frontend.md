# Frontend

The blog frontend lives in `front/` and uses Next.js through Vinext.

## Requirements

- Node.js 22.13 or newer
- pnpm
- Ktor API available at `http://localhost:8080`

## Development

```bash
cd front
pnpm install
pnpm dev
```

The frontend is served at `http://localhost:3000`.

## Configuration

Copy `front/.env.example` to `front/.env.local` when overriding the API URL:

```text
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Authentication

The login page calls the Ktor authentication API. The returned JWT and user
profile are stored in browser `sessionStorage` for the lifetime of the tab.

Local credentials are configured through the backend environment variables
documented in [features/login.md](features/login.md).

## Build

```bash
cd front
pnpm build
```

## Vercel deployment

The Vercel project is `jimmy-blog` in the `dasog94s-projects` team. Its production
URL is https://jimmy-blog-three.vercel.app. Run commands from `front/`.
The Vercel build uses Vinext with Nitro and the explicit Tailwind CSS entry.

```bash
pnpm build:vercel
vercel link --project jimmy-blog --scope dasog94s-projects
vercel deploy --prebuilt --prod --scope dasog94s-projects
```

For Git deployments, connect `dasog94/my-blog`, use `main` as the production
branch, and set the project's Root Directory to `front`. The committed
`front/vercel.json` selects the Vercel build command. The Nitro preset generates
`.vercel/output`, including the server function for `/writing/[slug]`.

Set `NEXT_PUBLIC_API_URL` to the deployed Ktor API before building, and allow
the frontend's origin in the backend's `CORS_ALLOWED_ORIGINS` configuration.
Public environment variables are embedded in the client build.

After deployment, verify `/writing/seoul-low-rise-homes` on the production URL
and check that the homepage links to it. A local build or GitHub push alone
does not verify that the production alias serves the new article.
