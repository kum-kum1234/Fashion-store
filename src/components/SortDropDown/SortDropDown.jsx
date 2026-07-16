import "./SortDropdown.css";

function SortDropdown({ sortOption, setSortOption }) {
  return (
    <div className="sort-dropdown">
      <label htmlFor="sort">Sort By</label>

      <select
        id="sort"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="lowToHigh">Price : Low → High</option>
        <option value="highToLow">Price : High → Low</option>
        <option value="rating">Highest Rating</option>
      </select>
    </div>
  );
}

export default SortDropdown;