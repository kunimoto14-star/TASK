import React from 'react';

const TaskFilter = ({ filter, setFilter }) => {
  return (
    <div className="filter-container">
      {['All', 'Active', 'Completed'].map((f) => (
        <button
          key={f}
          className={`filter-btn ${filter === f ? 'active' : ''}`}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;
