const CategoryFilter = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="category-filter">
      <select
        value={selectedCategory}
        onChange={onCategoryChange}
      >
        <option value="all">
          All Categories
        </option>

        {categories.map(
          (category, index) => (
            <option
              key={index}
              value={category.slug}
            >
              {category.name}
            </option>
          )
        )}
      </select>
    </div>
  );
};

export default CategoryFilter;