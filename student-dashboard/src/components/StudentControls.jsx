function StudentControls({
  filter,
  setFilter,
  search,
  setSearch,
  sort,
  setSort,
}) {
  const handleSortToggle = () => {
    setSort((prev) => (prev === 'high' ? 'low' : 'high'));
  };

  return (
    <div className="controls">
      <div className="filters">
        <button
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          all
        </button>
        <button
          className={filter === 'pass' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('pass')}
        >
          pass
        </button>
        <button
          className={filter === 'fail' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('fail')}
        >
          fail
        </button>
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="btn sort-btn" onClick={handleSortToggle}>
        {sort === 'high' ? 'Sort: High Low' : 'Sort: Low High'}
      </button>
    </div>
  );
}

export default StudentControls;