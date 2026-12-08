# FlashcardGenerator

An AI study tool that turns notes into flashcards.

## Overview

FlashcardGenerator is a Next.js app. After signing in with Clerk, you paste or type notes and the Google Gemini API returns a deck of question and answer flashcards that you can flip through in an interactive viewer.

## Features

- Flashcards generated from free-form notes by Google Gemini
- Interactive viewer with a flip animation
- Clerk authentication protecting flashcard creation
- Server-side route at `/api/flashcards` that makes all Gemini calls
- Vercel Analytics

## Tech Stack

- **Language:** TypeScript
- **Framework:** Next.js, React
- **Tools:** Google Gemini API, Clerk, Vercel Analytics, OpenNext for Cloudflare, Wrangler

## Architecture

`app/page.tsx` renders `FlashcardCreator` and `FlashcardViewer` from `components/`, wrapped by `ClerkWrapper`. The route handler `app/api/flashcards/route.ts` calls Gemini so the key stays on the server.

## Getting Started

### Prerequisites

- Node.js and npm
- A Google Gemini API key
- A Clerk application

### Installation

```sh
git clone https://github.com/aprameyak/FlashcardGenerator.git
cd FlashcardGenerator
npm install
```

### Usage

Create `.env.local` with `GEMINI_API_KEY` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (plus the Clerk secret key), then run:

```sh
npm run dev
```

Live site: https://flashcards.aprameyakannan.com

## License

MIT. See [LICENSE](LICENSE).
