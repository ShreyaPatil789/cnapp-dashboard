import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/Header';
import DashboardToolbar from './components/DashboardToolbar';
import CategorySection from './components/CategorySection';
import AddWidgetDrawer from './components/AddWidgetDrawer';
import { openDrawer, removeWidget, setSearchQuery } from './store/dashboardSlice';

function App() {
  const dispatch = useDispatch();
  const { categories, searchQuery } = useSelector((state) => state.dashboard);

  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(message) {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2200);
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const { visibleSections, totalMatches, hiddenMatches, firstHiddenCategoryId } = useMemo(() => {
    let matches = 0;
    let hidden = 0;
    let firstHiddenCat = null;

    const sections = categories
      .map((category) => {
        const filtered = category.widgets.filter((widget) => {
          if (!normalizedQuery) return widget.visible;

          const textMatch =
            widget.name.toLowerCase().includes(normalizedQuery) ||
            (widget.text || '').toLowerCase().includes(normalizedQuery) ||
            category.name.toLowerCase().includes(normalizedQuery);

          if (textMatch && !widget.visible) {
            hidden += 1;
            if (!firstHiddenCat) firstHiddenCat = category.id;
            return false;
          }
          return widget.visible && textMatch;
        });

        matches += filtered.length;

        // Hide the optional Ticket section on default view when none of its widgets are enabled
        const shouldShow = normalizedQuery
          ? filtered.length > 0
          : category.id !== 'ticket' || filtered.length > 0;

        return shouldShow ? { category, widgets: filtered } : null;
      })
      .filter(Boolean);

    return {
      visibleSections: sections,
      totalMatches: matches,
      hiddenMatches: hidden,
      firstHiddenCategoryId: firstHiddenCat,
    };
  }, [categories, normalizedQuery]);

  function handleRemoveWidget(categoryId, widgetId) {
    dispatch(removeWidget({ categoryId, widgetId }));
    showToast('Widget removed from dashboard');
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard-main">
        <DashboardToolbar onNotify={showToast} />

        {normalizedQuery && (
          <div className="search-status">
            <span>
              Showing <strong>{totalMatches}</strong>{' '}
              {totalMatches === 1 ? 'widget' : 'widgets'} matching &ldquo;{searchQuery.trim()}&rdquo;
              {hiddenMatches > 0 && (
                <>
                  {' '}({hiddenMatches} hidden &ndash;{' '}
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => dispatch(openDrawer(firstHiddenCategoryId || 'cspm'))}
                  >
                    manage
                  </button>
                  )
                </>
              )}
            </span>
            <button
              type="button"
              className="link-btn"
              onClick={() => dispatch(setSearchQuery(''))}
            >
              Clear search
            </button>
          </div>
        )}

        {normalizedQuery && visibleSections.length === 0 ? (
          <div className="empty-search-card">
            <p>No visible widgets match &ldquo;{searchQuery.trim()}&rdquo;.</p>
            {hiddenMatches > 0 && (
              <div className="empty-search-hint">
                {hiddenMatches} matching {hiddenMatches === 1 ? 'widget is' : 'widgets are'} currently
                hidden in Add Widget.
              </div>
            )}
            <button
              type="button"
              className="btn-outline"
              onClick={() =>
                hiddenMatches > 0
                  ? dispatch(openDrawer(firstHiddenCategoryId || 'cspm'))
                  : dispatch(setSearchQuery(''))
              }
            >
              {hiddenMatches > 0 ? 'Open Add Widget' : 'Clear Search'}
            </button>
          </div>
        ) : (
          visibleSections.map(({ category, widgets }) => (
            <CategorySection
              key={category.id}
              category={category}
              widgets={widgets}
              showPlaceholder={!normalizedQuery}
              onRemoveWidget={handleRemoveWidget}
              onAddWidget={(categoryId) => dispatch(openDrawer(categoryId))}
            />
          ))
        )}
      </main>

      <AddWidgetDrawer onNotify={showToast} />

      {toastMessage && (
        <div className="toast-msg" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
