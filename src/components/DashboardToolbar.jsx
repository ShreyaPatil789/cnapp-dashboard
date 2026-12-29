import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  RefreshCw,
  MoreVertical,
  Clock,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { openDrawer, resetDashboard, setTimeRange } from '../store/dashboardSlice';

const TIME_OPTIONS = ['Last 2 days', 'Last 7 days', 'Last 30 days', 'All time'];

function DashboardToolbar({ onNotify }) {
  const dispatch = useDispatch();
  const timeRange = useSelector((state) => state.dashboard.timeRange);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);

  const menuRef = useRef(null);
  const rangeRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (rangeRef.current && !rangeRef.current.contains(event.target)) {
        setRangeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleRefresh() {
    setIsRefreshing(true);
    onNotify('Dashboard refreshed');
    setTimeout(() => setIsRefreshing(false), 450);
  }

  function handleReset() {
    dispatch(resetDashboard());
    setMenuOpen(false);
    onNotify('Dashboard reset to default widgets');
  }

  return (
    <div className="dashboard-toolbar">
      <h1 className="dashboard-title">CNAPP Dashboard</h1>

      <div className="toolbar-actions">
        <button
          type="button"
          className="btn-outline"
          onClick={() => dispatch(openDrawer('cspm'))}
        >
          <span>Add Widget</span>
          <Plus size={14} />
        </button>

        <button
          type="button"
          className="btn-icon"
          aria-label="Refresh dashboard"
          title="Refresh dashboard"
          onClick={handleRefresh}
        >
          <RefreshCw size={14} className={isRefreshing ? 'spin-once' : ''} />
        </button>

        <div className="dropdown-wrapper" ref={menuRef}>
          <button
            type="button"
            className="btn-icon"
            aria-label="Dashboard actions"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MoreVertical size={14} />
          </button>

          {menuOpen && (
            <div className="menu-popover">
              <button type="button" className="menu-item" onClick={handleReset}>
                <RotateCcw size={13} />
                <span>Reset defaults</span>
              </button>
            </div>
          )}
        </div>

        <div className="dropdown-wrapper" ref={rangeRef}>
          <button
            type="button"
            className="time-range-btn"
            onClick={() => setRangeOpen((prev) => !prev)}
          >
            <Clock size={14} />
            <span className="time-divider" />
            <span>{timeRange}</span>
            <ChevronDown size={14} />
          </button>

          {rangeOpen && (
            <div className="menu-popover">
              {TIME_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`menu-item ${timeRange === option ? 'active' : ''}`}
                  onClick={() => {
                    dispatch(setTimeRange(option));
                    setRangeOpen(false);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardToolbar;
