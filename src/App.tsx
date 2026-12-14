import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar";

export default function App() {
  const apiUrl = import.meta.env.VITE_API_URL;

  const { isPending, error, data } = useQuery({
    queryKey: ["Title"],
    queryFn: () => fetch(apiUrl).then((res) => res.json),
  });
  if (isPending) return "Loading...";
  if (error) return "An error has occured" + error.message;
  return (
    <section className="h-screen overflow-hidden bg-zinc-950 text-white">
      <Navbar />
      <div>{JSON.stringify(data)}</div>
    </section>
  );
}
