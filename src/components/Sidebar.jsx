import React from 'react';

function Sidebar({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <aside className="p-3 border-end h-100">
      <div className="mb-3 px-2 d-none d-md-block">
        <span className="text-uppercase fw-bold text-secondary small">
          Catégories
        </span>
      </div>

      <div className="d-flex flex-row flex-md-column gap-2 overflow-auto pb-2 pb-md-0">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`category-btn text-nowrap ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
