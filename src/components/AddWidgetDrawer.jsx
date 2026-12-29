import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  closeDrawer,
  deleteCustomWidget,
  saveDrawerChanges,
  setActiveCategoryTab,
} from '../store/dashboardSlice';

function AddWidgetDrawer({ onNotify }) {
  const dispatch = useDispatch();
  const { categories, drawerOpen, activeCategoryId } = useSelector((state) => state.dashboard);

  const [visibilityMap, setVisibilityMap] = useState({});
  const [draftWidgets, setDraftWidgets] = useState({});
  const [widgetName, setWidgetName] = useState('');
  const [widgetText, setWidgetText] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!drawerOpen) return;
    const initialMap = {};
    categories.forEach((cat) => {
      cat.widgets.forEach((widget) => {
        initialMap[widget.id] = widget.visible;
      });
    });
    setVisibilityMap(initialMap);
    setDraftWidgets({});
    setWidgetName('');
    setWidgetText('');
    setFormError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawerOpen]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && drawerOpen) {
        dispatch(closeDrawer());
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, dispatch]);

  if (!drawerOpen) return null;

  const activeCategory =
    categories.find((cat) => cat.id === activeCategoryId) || categories[0];

  const mergedWidgets = [
    ...(activeCategory?.widgets || []),
    ...(draftWidgets[activeCategory?.id] || []),
  ];

  function toggleCheckbox(widgetId) {
    setVisibilityMap((prev) => ({
      ...prev,
      [widgetId]: !prev[widgetId],
    }));
  }

  function createDraftWidget(name, text, categoryId) {
    return {
      id: `widget-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      text: text.trim(),
      visible: true,
      type: 'text',
      isCustom: true,
    };
  }

  function handleAddToDraft(event) {
    event.preventDefault();
    if (!widgetName.trim()) {
      setFormError('Please enter a widget name.');
      return;
    }
    if (!widgetText.trim()) {
      setFormError('Please enter widget text.');
      return;
    }

    const newWidget = createDraftWidget(widgetName, widgetText, activeCategory.id);
    setDraftWidgets((prev) => ({
      ...prev,
      [activeCategory.id]: [...(prev[activeCategory.id] || []), newWidget],
    }));
    setVisibilityMap((prev) => ({
      ...prev,
      [newWidget.id]: true,
    }));
    setWidgetName('');
    setWidgetText('');
    setFormError('');
  }

  function handleRemoveDraft(categoryId, widgetId) {
    setDraftWidgets((prev) => ({
      ...prev,
      [categoryId]: (prev[categoryId] || []).filter((item) => item.id !== widgetId),
    }));
  }

  function handleDeleteSavedCustom(categoryId, widgetId) {
    dispatch(deleteCustomWidget({ categoryId, widgetId }));
    setVisibilityMap((prev) => {
      const next = { ...prev };
      delete next[widgetId];
      return next;
    });
    onNotify('Custom widget deleted');
  }

  function handleConfirm() {
    let finalNewWidgets = draftWidgets;
    let finalVisibilityMap = visibilityMap;

    // If the user typed a new widget without clicking "Add to list" first, include it on confirm
    if (widgetName.trim() || widgetText.trim()) {
      if (!widgetName.trim() || !widgetText.trim()) {
        setFormError('Please fill in both widget name and text.');
        return;
      }
      const extraWidget = createDraftWidget(widgetName, widgetText, activeCategory.id);
      finalNewWidgets = {
        ...draftWidgets,
        [activeCategory.id]: [...(draftWidgets[activeCategory.id] || []), extraWidget],
      };
      finalVisibilityMap = {
        ...visibilityMap,
        [extraWidget.id]: true,
      };
    }

    dispatch(
      saveDrawerChanges({
        visibilityMap: finalVisibilityMap,
        newWidgets: finalNewWidgets,
      })
    );
    onNotify('Dashboard updated');
  }

  return (
    <div
      className="drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Add Widget"
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(closeDrawer());
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <h2>Add Widget</h2>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close drawer"
            onClick={() => dispatch(closeDrawer())}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <p className="drawer-subtitle">
            Personalise your dashboard by adding the following widget
          </p>

          <div className="drawer-tabs" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={cat.id === activeCategory?.id}
                className={`drawer-tab ${cat.id === activeCategory?.id ? 'active' : ''}`}
                onClick={() => {
                  dispatch(setActiveCategoryTab(cat.id));
                  setFormError('');
                }}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          <div className="drawer-widget-list">
            {mergedWidgets.length === 0 ? (
              <p className="drawer-empty-list">No widgets in this category yet.</p>
            ) : (
              mergedWidgets.map((widget) => {
                const isDraft = (draftWidgets[activeCategory.id] || []).some(
                  (item) => item.id === widget.id
                );

                return (
                  <div key={widget.id} className="drawer-widget-row">
                    <label className="drawer-checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(visibilityMap[widget.id])}
                        onChange={() => toggleCheckbox(widget.id)}
                      />
                      <span>{widget.name}</span>
                    </label>

                    {widget.isCustom && (
                      <button
                        type="button"
                        className="drawer-delete-btn"
                        aria-label={`Delete ${widget.name}`}
                        title="Delete custom widget"
                        onClick={() =>
                          isDraft
                            ? handleRemoveDraft(activeCategory.id, widget.id)
                            : handleDeleteSavedCustom(activeCategory.id, widget.id)
                        }
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <form className="custom-widget-form" onSubmit={handleAddToDraft}>
            <h3>Create a new widget in {activeCategory?.shortName}</h3>

            <div className="form-group">
              <label htmlFor="widget-name-input">Widget Name</label>
              <input
                id="widget-name-input"
                type="text"
                placeholder="e.g. Compliance Score"
                value={widgetName}
                onChange={(e) => {
                  setWidgetName(e.target.value);
                  if (formError) setFormError('');
                }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="widget-text-input">Widget Text</label>
              <textarea
                id="widget-text-input"
                rows={3}
                placeholder="Enter text or summary for this widget..."
                value={widgetText}
                onChange={(e) => {
                  setWidgetText(e.target.value);
                  if (formError) setFormError('');
                }}
              />
            </div>

            {formError && <p className="form-error">{formError}</p>}

            <button type="submit" className="btn-secondary-add">
              <Plus size={13} />
              <span>Add to list</span>
            </button>
          </form>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => dispatch(closeDrawer())}
          >
            Cancel
          </button>
          <button type="button" className="btn-confirm" onClick={handleConfirm}>
            Confirm
          </button>
        </div>
      </aside>
    </div>
  );
}

export default AddWidgetDrawer;
