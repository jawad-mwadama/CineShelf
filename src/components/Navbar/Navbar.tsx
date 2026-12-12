import { Input } from "@base-ui/react/input";
import { Button } from "@base-ui/react/button";
import { Search } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-2">
      <span className="text-3xl font-semibold tracking-wide">Cineshelf</span>

      <div className="flex items-center justify-center gap-3">
        <Input
          type="Search"
          placeholder="Search movies"
          className="rounded-lg bg-zinc-700 px-2 py-1"
        />
        <Button className="rounded-md bg-white p-1 text-black">
          <Search className="h-5 w-5" />
        </Button>
      </div>

      <div>
        <ul className="hover flex cursor-pointer justify-center gap-6">
          <li
            hover:scale-75
            hover:underline-offset-1
            hover:duration-150
            hover:ease-in-out
          >
            Discover
          </li>

          <li
            hover:scale-75
            hover:underline-offset-1
            hover:duration-150
            hover:ease-in-out
          >
            Watch
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
