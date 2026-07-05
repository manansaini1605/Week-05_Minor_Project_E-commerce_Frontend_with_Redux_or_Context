const SortDropdown = ({
  sortOption,
  onSortChange,
}) => {
  return (
    <div className="sort-dropdown">
      <select
        value={sortOption}
        onChange={onSortChange}
      >
        <option value="default">
          Sort By
        </option>

        <option value="lowToHigh">
          Price: Low to High
        </option>

        <option value="highToLow">
          Price: High to Low
        </option>

        <option value="rating">
          Top Rated
        </option>

        <option value="az">
          Alphabetical A-Z
        </option>

        <option value="za">
          Alphabetical Z-A
        </option>
      </select>
    </div>
  );
};

export default SortDropdown;