# Shift Tracker

A small volunteer shift planner for a community group. Admins create shifts that have a fixed number of places. Volunteers sign up until a shift is full, and admins confirm who attended, so hours are only counted once confirmed.

The aim is a small app that is finished and easy to explain, rather than a big one that is half-built.

## Features

- **Accounts and roles:** email and password sign-up with Better Auth, with `admin` and `volunteer` roles.
- **Shifts with capacity:** admins create shifts with a set number of places (for example 5).
- **Sign-ups that stop when full:** the capacity check and the sign-up happen in one atomic database update, so two people can't take the last place at the same time.
- **Access control:** volunteers can only see and change their own sign-ups. The server checks this on every endpoint, not just in the UI.
- **One validation schema:** the same Zod schema validates the form in the browser and the request on the server.
- **Attendance and hours** (stretch): admins confirm attendance, and the app adds up hours per volunteer. Volunteers can't report their own hours.
- **Achievements** (stretch): badges such as "First shift", "10 hours" and "5 shifts this month". They are worked out on the server from confirmed hours only.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Auth | Better Auth (email + password) |
| Database | MongoDB (official driver) |
| Validation | Zod |
| Tests | Vitest + mongodb-memory-server |
| Package manager | Bun |

### Why Vitest instead of Jest

I wanted to try something new. I've used Jest before, and this project was a good chance to learn Vitest. It also suits this stack better:

- **ESM support.** Better Auth only ships as an ES module. Vitest handles that without extra setup. Jest runs CommonJS by default, so it would need `transformIgnorePatterns` workarounds.
- **Less config.** One short `vitest.config.ts` covers TypeScript, path aliases and ESM.
- **Fast feedback.** Vitest starts quickly, and watch mode only re-runs the tests affected by a change.

Vitest's API matches Jest's (`describe`, `it`, `expect`, mocks), so the tests would look almost the same in Jest.

The capacity tests use `mongodb-memory-server`, which runs a real MongoDB in memory. A mocked database can't show that the atomic "full shift" update actually prevents overbooking.

## Getting started

### Prerequisites

- [Bun](https://bun.sh)
- A local MongoDB, for example:

  ```bash
  docker run -d --name shift-mongo -p 27017:27017 mongo:8
  ```

### Setup

```bash
bun install
bunx @better-auth/cli secret   # copy the output into .env.local
```

Create a `.env.local` file:

```
BETTER_AUTH_SECRET=<generated secret>
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/shift-tracker
```

### Run

```bash
bun run dev        # start the app at http://localhost:3000
bun run test       # run the tests (use this, not `bun test`, which runs Bun's own test runner)
bun run lint       # lint the code
```

## Planned

- A Go function on AWS Lambda, deployed with SST, that returns a shift summary and calculates achievements. For now that logic lives in the Next.js server code. It's kept as pure functions so it can move to Go later.
