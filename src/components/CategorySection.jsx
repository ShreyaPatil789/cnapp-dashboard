import React from 'react';
import WidgetCard from './WidgetCard';
import AddWidgetPlaceholder from './AddWidgetPlaceholder';

function CategorySection({ category, widgets, showPlaceholder, onRemoveWidget, onAddWidget }) {
  return (
    <section className="category-section">
      <h2 className="category-title">{category.name}</h2>

      <div className="widgets-grid">
        {widgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onRemove={() => onRemoveWidget(category.id, widget.id)}
          />
        ))}

        {showPlaceholder && <AddWidgetPlaceholder onClick={() => onAddWidget(category.id)} />}
      </div>
    </section>
  );
}

export default CategorySection;
