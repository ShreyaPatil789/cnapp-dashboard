import React from 'react';
import { X, BarChart2 } from 'lucide-react';
import DonutChart from './DonutChart';
import StackedBarChart from './StackedBarChart';

function WidgetCard({ widget, onRemove }) {
  function renderContent() {
    if (widget.type === 'donut') {
      return (
        <DonutChart
          data={widget.chartData}
          total={widget.total}
          totalLabel={widget.totalLabel}
        />
      );
    }

    if (widget.type === 'stacked-bar') {
      return (
        <StackedBarChart
          data={widget.chartData}
          total={widget.total}
          totalLabel={widget.totalLabel}
        />
      );
    }

    if (widget.type === 'empty') {
      return (
        <div className="empty-widget-state">
          <BarChart2 size={38} strokeWidth={1.3} color="#cbd5e1" />
          <p>{widget.text || 'No Graph data available!'}</p>
        </div>
      );
    }

    return (
      <div className="text-widget-content">
        <p>{widget.text}</p>
      </div>
    );
  }

  return (
    <article className="widget-card">
      <div className="widget-header">
        <h3 className="widget-title">{widget.name}</h3>
        <button
          type="button"
          className="widget-remove-btn"
          aria-label={`Remove ${widget.name}`}
          title="Remove widget"
          onClick={onRemove}
        >
          <X size={14} />
        </button>
      </div>

      <div className="widget-body">{renderContent()}</div>
    </article>
  );
}

export default WidgetCard;
