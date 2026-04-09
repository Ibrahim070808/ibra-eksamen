function TaskFilters({ currentFilter, setCurrentFilter, searchQuery, setSearchQuery }) {
  return (
    <div className="filters">
      <button onClick={() => setCurrentFilter("all")}>Alle</button>
      <button onClick={() => setCurrentFilter("completed")}>Fullførte</button>
      <button onClick={() => setCurrentFilter("active")}>Ikke fullførte</button>

      <input
        type="text"
        placeholder="Søk etter oppgave"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default TaskFilters;
