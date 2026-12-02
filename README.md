# WBS Travel Journal SPA (solution)

Solution for the Travel Journal SPA authentication and authorization exercise at WBS Coding School. The React app signs users up, in and out with [Better Auth's React client](https://www.better-auth.com/docs/concepts/client), protects the page for creating posts and shows the edit and delete buttons only to a post's author or an admin.

The browser keeps the session in an `HttpOnly` cookie set by the API. The app never reads a token and stores nothing in `localStorage`.

## Setup

Run the [Travel Journal API solution](https://github.com/WebDev-WBSCodingSchool/wbs-travel-journal-api-full) (`main`) first, on port `8000`, and follow its README.

- Clone the repo and `cd` into it
- Use the latest LTS of Node.js
- `npm i` to install dependencies
- `npm run dev` and open `http://localhost:5173`

No environment variables are needed. The Vite development server forwards every request that starts with `/api` to `http://localhost:8000` (see `server.proxy` in `vite.config.ts`), so the browser only talks to `http://localhost:5173`. The API trusts that origin through its `SPA_ORIGIN` variable, which defaults to `http://localhost:5173`.

## Commands

- `npm run dev`: starts the development server with the `/api` proxy
- `npm run lint`: checks the code with [oxlint](https://oxc.rs/docs/guide/usage/linter)
- `npm run build`: type-checks the code with `tsc -b` and builds the app into `dist`
- `npm run preview`: serves the build from `dist`, with the same proxy

In production there is no Vite server. The static host forwards `/api/*` to the API with a rewrite rule instead, as the deployment guide shows.

## Structure

```bash
src
├── App.tsx                 # Routes: GuestLayout around login and register, ProtectedLayout around create
├── components
│   ├── Posts               # PostCard, EditModal (no author field), DeleteModal
│   ├── UI                  # Navbar (useSession, greeting, sign-out), skeletons
│   └── index.ts
├── data
│   ├── auth.ts             # authClient with the admin plugin
│   ├── index.ts
│   └── posts.ts            # Calls to /api/posts
├── index.css
├── layouts
│   ├── GuestLayout.tsx     # Sends signed-in users to /
│   ├── ProtectedLayout.tsx # Sends signed-out users to /login
│   ├── RootLayout.tsx
│   └── index.ts
├── main.tsx
├── pages                   # CreatePost, Home, Login, NotFound, Post, Register
└── types
    └── index.ts            # Author, PostInput, DbPost with the populated author
```

Hiding pages and buttons only improves the experience. The API's `requireAuth` and `authorize` middleware are what protect the data.

The JWT version of this solution, which used a separate auth server, is tagged `jwt-auth-final`.
