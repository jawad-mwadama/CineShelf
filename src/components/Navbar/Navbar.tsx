import { Input } from "@base-ui/react/input";

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-2">
      <span className="text-3xl font-semibold tracking-wide">Cineshelf</span>
      <Input
        type="Search"
        placeholder="Search movies"
        className="rounded-lg bg-zinc-700 px-2 py-1"
      />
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
