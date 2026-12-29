import React from 'react';
import { Search, X, Bell, ChevronDown } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/dashboardSlice';

function Header() {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.dashboard.searchQuery);

  return (
    <header className="top-header">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <span className="breadcrumb-muted">Home</span>
        <span className="breadcrumb-sep">&gt;</span>
        <span className="breadcrumb-active">Dashboard V2</span>
      </nav>

      <div className="header-right">
        <div className="search-box">
          <Search size={14} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search anything..."
            aria-label="Search widgets"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={() => dispatch(setSearchQuery(''))}
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="header-icons">
          <button type="button" className="header-icon-btn" aria-label="More options">
            <ChevronDown size={15} />
          </button>
          <button type="button" className="header-icon-btn" aria-label="Notifications">
            <Bell size={15} />
          </button>
          <div className="user-avatar" title="User">
            U
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
