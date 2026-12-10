# usePopcorn

A movie discovery and personal watchlist application. Search for movies, explore their details, and save the ones you have watched with your own rating.

**Live application:** https://usepopcorn05.netlify.app/

## Features

- Search the OMDb catalog by movie title.
- View movie details, including the plot, cast, director, release date, and IMDb rating.
- Rate movies and save them to your watched list.
- Review watchlist averages and remove movies.
- Persist your watched list in the current browser using `localStorage`.
- Show useful feedback for missing movies, API errors, and API request limits.
- Adapt the layout for mobile, tablet, and desktop screen sizes.

## Built with

- React 19
- Vite 8
- JavaScript and CSS
- [OMDb API](https://www.omdbapi.com/) for movie data

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- An OMDb API key. Request one from the [OMDb API key page](https://www.omdbapi.com/apikey.aspx).

## Run locally

1. Clone or download this repository and open its root directory.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Create a local environment file by copying `.env.example` to `.env.local`:

   **Windows PowerShell**

   ```powershell
   Copy-Item .env.example .env.local
   ```

   **macOS / Linux**

   ```sh
   cp .env.example .env.local
   ```

4. Open `.env.local` and set your OMDb API key:

   ```dotenv
   VITE_OMDB_API_KEY=your_omdb_api_key
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

   Open the local URL printed by Vite. Restart the dev server after changing environment variables.

## Environment variables

| Variable            | Required | Description             |
| ------------------- | -------- | ----------------------- |
| `VITE_OMDB_API_KEY` | Yes      | API key issued by OMDb. |

Vite exposes variables prefixed with `VITE_` to browser code. This key is therefore visible to users of the deployed application; it is not a secure place for a private credential. The `.env.local` file is excluded from Git, but for a production deployment that must keep the key private, call OMDb through a server-side endpoint and store the key in the hosting provider's server-side environment settings. Never commit a real key.

## Production build

```sh
npm run build
npm run preview
```

Configure `VITE_OMDB_API_KEY` in your deployment environment before building. The generated static site can be hosted by a static hosting provider; configure the host to serve `index.html` for application routes if you add client-side routing.

## Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the Vite development server.      |
| `npm run build`   | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally.   |
| `npm run lint`    | Run ESLint.                             |

## Data and API behavior

Watched movies are stored in the browser's `localStorage` under `watchList`. They are local to that browser and are not backed up or synchronized between devices. Clearing browser storage removes this list.

Movie search and detail requests use the OMDb API. If the API key is missing or invalid, the service is unreachable, or the API request limit has been reached, the application displays an error message. Requests may be subject to OMDb's availability and usage limits.
