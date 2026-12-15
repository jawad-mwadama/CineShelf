import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar";

interface OmdbSearchItem {
  Title: string;
  Year: string;
  imdbId: string;
  type: string;
  Poster: string;
}

interface OmdbResponse {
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

export default function App() {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
  const BASE_URL =
    import.meta.env.VITE_OMDB_BASE_URL || "https://www.omdbapi.com/";

  function ensureEnvConfig(): { apiKey: string; baseUrl: string } {
    if (!API_KEY) {
      throw new Error("Missing VITE_API_URL in environment variables");
    }
    return { apiKey: API_KEY, baseUrl: BASE_URL };
  }

  async function fetchMovieList(query: string): Promise<OmdbSearchItem[]> {
    const { apiKey, baseUrl } = ensureEnvConfig();
  }

  const { isPending, error, data } = useQuery<OmdbMovie>({
    queryKey: ["Title", API_URL],
    queryFn: fetchMovie,
  });
  if (isPending) return <div className="p-6 text-white">Loading...</div>;
  if (error)
    return (
      <div className="p-6 text-red-400">
        An error has occurred: {error.message}
      </div>
    );

  return (
    <section className="h-screen overflow-hidden bg-zinc-950 text-white">
      <Navbar />
      <div className="flex flex-col gap-6 sm:flex-row">
        {data.Poster && data.Poster !== "N/A" && (
          <img
            src={data.Poster}
            alt={data.Title}
            className="w-48 rounded-lg object-cover"
          />
        )}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">
            {data.Title} ({data.Year})
          </h1>
          <p className="text-sm text-zinc-400">
            {data.Genre} • {data.Runtime}
          </p>
          <p className="text-sm text-zinc-200">{data.Plot}</p>
          <p className="text-xs text-zinc-400">Director: {data.Director}</p>
        </div>
      </div>
    </section>
  );
}
