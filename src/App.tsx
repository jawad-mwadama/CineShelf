import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar";

interface OmdbMovie {
  Title: string;
  Year: string;
  Rated: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Plot: string;
  Poster: string;
  Response: "True" | "False";
  Error?: string;
}

export default function App() {
  const API_URL = import.meta.env.VITE_API_URL;

  async function fetchMovie(): Promise<OmdbMovie> {
    if (!API_URL) {
      throw new Error("Missing VITE_API_URL in environment variables");
    }
    const res = await fetch(API_URL);
    if (!res.ok) {
      throw new Error(`Network error: ${res.status}`);
    }
    const json: OmdbMovie = await res.json();
    if (json.Response === "False") {
      throw new Error(json.Error || "Failed to fetch movie from OMDb");
    }

    return json;
  }

  const { isPending, error, data } = useQuery<OmdbMovie>({
    queryKey: ["movie", API_URL],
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
