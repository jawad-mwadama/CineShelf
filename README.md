# CineShelf 🎬

A movie discovery and personal watchlist application built with React and TypeScript.

CineShelf allows users to discover movies, search for titles, explore movie details, and maintain a personal watchlist of movies they intend to watch.

The application integrates with The Movie Database (TMDB) API to retrieve movie information and uses TanStack Query and Redux Toolkit to manage server state and client state respectively.

## ✨ Features

### Movie Discovery

- Browse popular and trending movies.
- Search for movies by title.
- View detailed movie information.
- Discover related and recommended movies.

### Personal Watchlist

- Add movies to a personal watchlist.
- Remove movies from the watchlist.
- View saved movies.
- Persist watchlist data across browser sessions.

### Search & Data Management

- Debounced search input.
- Server-state caching with TanStack Query.
- Conditional and dependent queries.
- Efficient API request management.
- Loading, error and empty states.

## 🛠️ Tech Stack

| Technology     | Purpose                 |
| -------------- | ----------------------- |
| React          | UI development          |
| TypeScript     | Static type checking    |
| Tailwind CSS   | Styling                 |
| shadcn/ui      | UI components           |
| TanStack Query | Server-state management |
| Redux Toolkit  | Client-state management |
| React Router   | Client-side routing     |
| TMDB API       | Movie data              |

## 🏗️ Application Architecture

CineShelf separates server state from client state.

**TanStack Query**

- Handles movie data fetched from TMDB.
- Manages caching and background refetching.
- Handles asynchronous server requests.

**Redux Toolkit**

- Manages the user's watchlist.
- Stores saved movie identifiers.
- Provides centralized client-state management.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- TMDB API access

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/jawad-mwadama/CineShelf
   ```

2. Navigate into the project:

   ```bash
   cd cine-shelf
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure environment variables.

   Create a `.env` file in the project root:

   ```env
   VITE_TMDB_API_KEY=your_api_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## 🔑 API Integration

Movie information is provided by the [TMDB API](https://developer.themoviedb.org/docs).

CineShelf uses TMDB to retrieve movie listings, search results, movie details and recommendations.

## 📌 Project Status

Currently in development.

Planned improvements:

- Advanced movie filtering and sorting.
- Improved search experience.
- Additional recommendation features.
- User authentication and cloud-synced watchlists.

## 📄 Credits

Movie data and images provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.
