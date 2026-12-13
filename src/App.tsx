import { useQuery, useQueryClient } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar";

export default function App() {
  const apiUrl = import.meta.env.VITE_API_URL;

  const getTitles = async () => {
    const res = await fetch(apiUrl);
    if (!res.ok) {
      throw new Error("Failed to fetch movies");
    }
    return await res.json();
  };
  // const queryClient = useQueryClient();

  const { data } = useQuery({ queryKey: ["Title"], queryFn: getTitles });
  return (
    <section className="h-screen overflow-hidden bg-zinc-950 text-white">
      <Navbar />
      <div>{JSON.stringify(data)}</div>
    </section>
  );
}
