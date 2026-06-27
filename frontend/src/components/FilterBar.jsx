const FilterBar = ({ filters, onFilterChange, onAddClick }) => {
  const handleChange = (e) => {
    onFilterChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        name="search"
        placeholder="Search tasks by title"
        value={filters.search}
        onChange={handleChange}
        className="filter-bar__search"
      />

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="dueDate">Due date</option>
        <option value="priority">Priority</option>
      </select>

      <button className="btn btn--primary" onClick={onAddClick}>
        + Add task
      </button>
    </div>
  );
};

export default FilterBar;
