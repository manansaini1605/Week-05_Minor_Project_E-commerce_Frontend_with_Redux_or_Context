const SearchBar = ({
  value,
  onChange,
}) => {
  return (
    <div className="products-search">
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBar;