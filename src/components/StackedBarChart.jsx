import React from 'react';

function StackedBarChart({ data = [], total = 0, totalLabel = 'Total' }) {
  const sum = data.reduce((acc, item) => acc + item.value, 0) || 1;

  return (
    <div className="stacked-bar-layout">
      <div className="stacked-bar-metric">
        <span className="metric-value">{total}</span>
        <span className="metric-label">{totalLabel}</span>
      </div>

      <div className="stacked-bar-track" role="img" aria-label={`${total} ${totalLabel}`}>
        {data.map((item) => {
          const widthPercent = (item.value / sum) * 100;
          return (
            <div
              key={item.label}
              className="stacked-bar-segment"
              style={{
                width: `${widthPercent}%`,
                backgroundColor: item.color,
              }}
              title={`${item.label}: ${item.value}`}
            />
          );
        })}
      </div>

      <ul className="stacked-bar-legend">
        {data.map((item) => (
          <li key={item.label} className="legend-item">
            <span className="legend-square" style={{ backgroundColor: item.color }} />
            <span>
              {item.label} ({item.value})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StackedBarChart;
