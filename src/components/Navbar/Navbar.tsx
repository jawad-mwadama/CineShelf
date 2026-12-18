import { Input } from "@base-ui/react/input";
import { Button } from "@base-ui/react/button";
import { Search } from "lucide-react";

interface MovieSearch {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  onSearch: (e: React.FormEvent<HTMLFormElement>, query: string) => void;
}

function Navbar({ searchTerm, setSearchTerm, onSearch }: MovieSearch) {
  return (
    <nav className="flex items-center justify-between p-2">
      <span className="text-xl font-bold tracking-wide sm:text-2xl md:text-3xl">
        Cine-shelf
      </span>

      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <form
          onSubmit={(e) => onSearch(e, searchTerm)}
          className="flex items-center justify-center gap-2 sm:gap-3"
        >
          <Input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search movies"
            className="rounded-lg bg-zinc-700 px-2 py-1"
          />

          <Button type="submit" className="rounded-md bg-white p-1 text-black">
            <Search className="h-3 w-3 sm:h-5 sm:w-5" />
          </Button>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
