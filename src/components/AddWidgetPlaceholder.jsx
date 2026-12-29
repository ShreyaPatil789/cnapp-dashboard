import React from 'react';
import { Plus } from 'lucide-react';

function AddWidgetPlaceholder({ onClick }) {
  return (
    <div className="placeholder-card">
      <button type="button" className="placeholder-add-btn" onClick={onClick}>
        <Plus size={14} />
        <span>Add Widget</span>
      </button>
    </div>
  );
}

export default AddWidgetPlaceholder;
