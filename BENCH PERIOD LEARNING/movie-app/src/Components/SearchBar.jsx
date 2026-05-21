const SearchBar = ({ query, setQuery, onSearch }) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        // onKeyDown={(e) => {
        //   if (e.key === "Enter") onSearch();
        // }}
        className="px-4 py-2 w-64 rounded-lg text-white outline-white"
      />

      {/* <button
        onClick={onSearch}
        className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
      >
        Search
      </button> */}
    </div>
  );
};

export default SearchBar;
