function MissingApiKey() {
  return (
    <div className="rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-300">
      <code>VITE_OMDB_API_KEY</code> is missing. Add it to your
      <code>.env</code> file and restart the dev server.
    </div>
  );
}

export default MissingApiKey;
