# ProjectHub

_Brainstorm, explore and find your team's next build._

ProjectHub is a place for a team to share project ideas and decide what to build next. Anyone can post an idea with a short pitch, a longer description and a difficulty rating. Teammates can then open it and vote for the ones they'd want to build.

It was built as a group project at Dev Academy Aotearoa (Kārengo 2026) by Josh, Sam, Hannah, Dylan and Sohaimy, over six days in September 2026. The seed ideas are team in-jokes: a joke "project" for each of us.

<!-- TODO (Hannah): add a sentence or two in your own words, e.g. what it was like working as a team of five, or what you'd do differently. -->

![The ProjectHub home page, showing five project idea cards](screenshots/home.png)

## What it does

- **Browse ideas:** every idea appears as a card with who added it, its title, a short description and a 1–5 star difficulty rating.
- **Sort by name:** one button sorts the cards A–Z by the name of the person who added them.
- **Read an idea:** each idea has its own page with the full description, its difficulty as stars and a label (Easy, Medium or Hard), and how many teammates would build it.
- **Vote:** the "I would build this" button adds a vote, and the count updates straight away.
- **Add an idea:** a form for your name, title, short and long descriptions, and difficulty. After saving, you go straight to the new idea's page.

| An idea's page | Adding an idea |
| --- | --- |
| ![An idea's page with difficulty, votes and discussion](screenshots/idea.png) | ![The new idea form](screenshots/new-idea.png) |

## My part

I set up the database: the migrations for all five tables and the first seeds. I built the single idea page and the voting feature (the API routes, database functions and React Query hooks), and I did the CSS for the home and new idea pages.

## Tech

| Part | Tools |
| --- | --- |
| Client | React 18, TypeScript, Vite, React Router 7, TanStack Query 5, superagent |
| Styling | Tailwind CSS 4 |
| Server | Node, Express 4, TypeScript |
| Database | SQLite through Knex (migrations and seeds) |

## Running it locally

You need Node.js installed.

```sh
git clone https://github.com/HannahWLS/project-hub.git
cd project-hub
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Then open http://localhost:5173. The API runs on http://localhost:3000, and Vite passes `/api` requests to it.

## How it's built

### 1. How voting works

```mermaid
sequenceDiagram
  participant Page as Idea page
  participant Query as TanStack Query
  participant API as Express API
  participant DB as SQLite

  Page->>Query: useVotes(id)
  Query->>API: GET /api/v1/ideas/:id/votes
  API->>DB: count votes for this idea
  DB-->>Page: { votes: 2 }
  Page->>Query: click "I would build this"
  Query->>API: POST /api/v1/ideas/:id/votes
  API->>DB: insert a vote
  Query->>Query: invalidate the votes query
  Query->>API: GET /api/v1/ideas/:id/votes (refetch)
  API-->>Page: { votes: 3 }
```

The vote count isn't stored on the idea. Each vote is its own row, and the server counts the rows for an idea.

### 2. API

Every route is under `/api/v1/ideas`.

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| `GET` | `/` | | `{ ideas }` |
| `GET` | `/:id` | | `{ idea }`, or 404 |
| `POST` | `/` | `name`, `title`, `description_short`, `description_long`, `difficulty` | 201 and `{ id }` |
| `PATCH` | `/:id` | the same fields as `POST` | 204, or 404 |
| `GET` | `/:id/votes` | | `{ votes }`, a number |
| `POST` | `/:id/votes` | | 201 |

### 3. Database

We planned for comments and links to similar projects from the start, so those tables exist alongside the ideas and votes.

```mermaid
erDiagram
  users ||--o{ ideas : "adds"
  users ||--o{ votes : "casts"
  users ||--o{ comments : "writes"
  ideas ||--o{ votes : "gets"
  ideas ||--o{ comments : "has"
  ideas ||--o{ similar_projects : "links to"

  users {
    integer id PK
    string name
  }
  ideas {
    integer id PK
    integer user_id FK
    string name
    string emoji
    string title
    string description_short
    string description_long
    integer difficulty "1 to 5"
  }
  votes {
    integer id PK
    integer idea_id FK
    integer user_id FK
  }
  comments {
    integer id PK
    integer idea_id FK
    integer user_id FK
    string comment
  }
  similar_projects {
    integer id PK
    integer idea_id FK
    string name
    string url
  }
```

## What's not finished

We ran out of time on a few features:

- **Comments:** the discussion on each idea page shows placeholder comments, and the comment box doesn't post yet. The `comments` table is ready for it.
- **Editing:** the API has a `PATCH` route, but the "Edit idea" button doesn't lead to a page yet.
- **Similar projects:** the table exists but isn't shown anywhere yet.
- **Sign-in:** there are no accounts, so you type your name when you add an idea.
