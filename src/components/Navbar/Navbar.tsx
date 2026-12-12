import { Input } from "@base-ui/react/input";
import { Button } from "@base-ui/react/button";
import { Search } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-2">
      <span className="text-xl font-semibold tracking-wide sm:text-2xl md:text-3xl">
        Cineshelf
      </span>

      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <Input
          type="Search"
          placeholder="Search movies"
          className="rounded-lg bg-zinc-700 px-2 py-1"
        />
        <Button className="rounded-md bg-white p-1 text-black">
          <Search className="h-3 w-3 sm:h-5 sm:w-5" />
        </Button>
      </div>
    </nav>
  );
}

export default Navbar;
