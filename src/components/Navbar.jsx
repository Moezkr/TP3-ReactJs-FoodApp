import React from 'react';

function Navbar({ darkMode, setDarkMode, searchTerm, setSearchTerm, setSelectedCategory }) {
  return (
    <nav className="navbar navbar-expand border-bottom px-2 px-md-4 py-2 sticky-top bg-body">
      <div className="container-fluid d-flex align-items-center justify-content-between gap-2">
        
        <div className="d-flex align-items-center gap-2">
          <span className="fs-3">🍔</span>
          <span className="fw-bold fs-4 text-warning">
            Food <span className="text-body">App</span>
          </span>
        </div>

        <div className="flex-grow-1 mx-2 mx-md-4" style={{ maxWidth: '420px' }}>
          <div className="input-group">
            <span className="input-group-text bg-body-tertiary border-end-0 rounded-start-pill">
              <i className="bi bi-search text-secondary"></i>
            </span>
            <input
              type="text"
              className="form-control bg-body-tertiary border-start-0 border-end-0 shadow-none"
              placeholder="Rechercher un plat..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (setSelectedCategory && e.target.value.trim() !== '') {
                  setSelectedCategory('All');
                }
              }}
            />
            {searchTerm ? (
              <button
                type="button"
                className="input-group-text bg-body-tertiary border-start-0 rounded-end-pill text-secondary border-0"
                onClick={() => setSearchTerm('')}
              >
                <i className="bi bi-x-circle-fill"></i>
              </button>
            ) : (
              <span className="input-group-text bg-body-tertiary border-start-0 rounded-end-pill"></span>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1 fw-semibold d-flex align-items-center gap-1"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <>
                <i className="bi bi-sun-fill text-warning"></i>
                <span className="d-none d-md-inline">Light</span>
              </>
            ) : (
              <>
                <i className="bi bi-moon-stars-fill text-primary"></i>
                <span className="d-none d-md-inline">Dark</span>
              </>
            )}
          </button>

          <div 
            className="rounded-circle d-flex align-items-center justify-content-center bg-body-secondary text-secondary"
            style={{ width: '38px', height: '38px' }}
          >
            <i className="bi bi-person fs-5"></i>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
