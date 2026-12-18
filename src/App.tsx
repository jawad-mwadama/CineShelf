import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar";
import Welcome from "./components/Welcome/Welcome";

interface OmdbSearchItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

interface OmdbSearchResponse {
  Search?: OmdbSearchItem[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
}

interface OmdbMovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbID: string;
  Response: "True" | "False";
  Error?: string;
}

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL =
  import.meta.env.VITE_OMDB_BASE_URL || "https://www.omdbapi.com/";

function ensureEnvConfig(): { apiKey: string; baseUrl: string } {
  if (!API_KEY) {
    throw new Error("Missing VITE_OMDB_API_KEY in your .env file");
  }
  return { apiKey: API_KEY, baseUrl: BASE_URL };
}

async function fetchMovieList(query: string): Promise<OmdbSearchItem[]> {
  const { apiKey, baseUrl } = ensureEnvConfig();
  const url = new URL(baseUrl);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("s", query);

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Network error: ${res.status}`);
  }

  const json: OmdbSearchResponse = await res.json();
  if (json.Response === "False") {
    throw new Error(json.Error || "No movies found");
  }

  return json.Search ?? [];
}

async function fetchMovieDetails(imdbID: string): Promise<OmdbMovieDetail> {
  const { apiKey, baseUrl } = ensureEnvConfig();
  const url = new URL(baseUrl);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("i", imdbID);
  url.searchParams.set("plot", "full");

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Network error: ${res.status}`);
  }

  const json: OmdbMovieDetail = await res.json();
  if (json.Response === "False") {
    throw new Error(json.Error || "Failed to load movie details");
  }

  return json;
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  function handleSearch(e: React.FormEvent<HTMLFormElement>, query: string) {
    e.preventDefault();
    setSearchTerm(query.trim());
  }
  // const searchTerm = "Superman";

  const {
    data: movies,
    isPending: isListPending,
    error: listError,
  } = useQuery({
    queryKey: ["movies", searchTerm],
    queryFn: () => fetchMovieList(searchTerm),
    enabled: Boolean(API_KEY && searchTerm),
  });

  const {
    data: selectedMovie,
    isPending: isDetailPending,
    error: detailError,
  } = useQuery({
    queryKey: ["movie", selectedId],
    queryFn: () => fetchMovieDetails(selectedId!),
    enabled: Boolean(API_KEY && selectedId),
  });

  return (
    <section className="relative min-h-screen bg-zinc-950 text-white">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleSearch}
      />

      <main className="max-w-8xl space-y-8 p-6">
        <main className="max-w-8xl space-y-8 p-6">
          {!searchTerm.trim() ? (
            <Welcome />
          ) : (
            <>
              {!API_KEY && (
                <div className="rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-300">
                  <code>VITE_OMDB_API_KEY</code> is missing. Add it to your{" "}
                  <code>.env</code> file and restart the dev server.
                </div>
              )}
              {selectedId && (
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="mb-4 text-sm text-zinc-400 hover:text-white"
                  >
                    ← Close details
                  </button>

                  {isDetailPending && (
                    <p className="text-zinc-400">Loading movie details...</p>
                  )}

                  {detailError && (
                    <p className="text-red-400">Error: {detailError.message}</p>
                  )}

                  {selectedMovie && (
                    <div className="flex flex-col gap-6 sm:flex-row">
                      {selectedMovie.Poster !== "N/A" && (
                        <img
                          src={selectedMovie.Poster}
                          alt={selectedMovie.Title}
                          className="w-48 rounded-lg object-cover"
                        />
                      )}
                      <div className="space-y-3">
                        <h2 className="text-2xl font-bold">
                          {selectedMovie.Title} ({selectedMovie.Year})
                        </h2>
                        <p className="text-sm text-zinc-400">
                          {selectedMovie.Rated} • {selectedMovie.Genre} •{" "}
                          {selectedMovie.Runtime}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-200">
                          {selectedMovie.Plot}
                        </p>
                        <p className="text-xs text-zinc-400">
                          Director: {selectedMovie.Director}
                        </p>
                        <p className="text-xs text-zinc-400">
                          Cast: {selectedMovie.Actors}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              {isListPending && API_KEY && (
                <p className="text-zinc-400">Loading posters...</p>
              )}
              {listError && (
                <p className="text-red-400">
                  An error has occurred: {listError.message}
                </p>
              )}
              {movies && (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
                  {movies.map((movie) => {
                    const isSelected = movie.imdbID === selectedId;

                    return (
                      <button
                        key={movie.imdbID}
                        type="button"
                        onClick={() => setSelectedId(movie.imdbID)}
                        className={`group overflow-hidden rounded-lg text-left transition focus:outline-none ${
                          isSelected
                            ? "ring-2 ring-indigo-600"
                            : "hover:scale-[1.02]"
                        }`}
                      >
                        {movie.Poster !== "N/A" ? (
                          <img
                            src={movie.Poster}
                            alt={movie.Title}
                            className="aspect-2/3 w-full rounded-lg bg-zinc-900 object-cover"
                          />
                        ) : (
                          <div className="flex aspect-2/3 w-full items-center justify-center rounded-lg bg-zinc-900 p-4 text-center text-xs text-zinc-500">
                            No Poster
                          </div>
                        )}

                        <div className="mt-2">
                          <h3 className="truncate text-sm font-medium group-hover:text-indigo-600">
                            {movie.Title}
                          </h3>
                          <p className="text-xs text-zinc-500">{movie.Year}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </main>
      </main>
    </section>
  );
}
