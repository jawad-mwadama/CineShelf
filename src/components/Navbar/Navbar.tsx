function Navbar() {
  return (
    <nav className="flex items-center justify-between">
      <span className="text-3xl font-semibold tracking-wide">Cineshelf</span>
      <div>
        <ul className="hover flex cursor-pointer justify-center gap-4">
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
            Categories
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
