import React from 'react';

function DonutChart({ data = [], total = 0, totalLabel = 'Total' }) {
  const size = 136;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const sum = data.reduce((acc, item) => acc + item.value, 0) || 1;
  let runningOffset = 0;

  return (
    <div className="donut-layout">
      <div className="donut-svg-wrapper">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {data.map((item) => {
              const segmentLength = (item.value / sum) * circumference;
              const dashArray = `${segmentLength} ${circumference - segmentLength}`;
              const dashOffset = -runningOffset;
              runningOffset += segmentLength;

              return (
                <circle
                  key={item.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </g>
        </svg>

        <div className="donut-center-text">
          <span className="donut-total-value">{total}</span>
          <span className="donut-total-label">{totalLabel}</span>
        </div>
      </div>

      <ul className="donut-legend">
        {data.map((item) => (
          <li key={item.label} className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: item.color }} />
            <span>
              {item.label} ({item.value})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonutChart;
