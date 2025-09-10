import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export const ConfirmationModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  isLoading = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <div className="form-title-section">
            <div className="form-icon" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}>
              <AlertTriangle color="white" size={24} />
            </div>
            <h3 className="modal-title">{title}</h3>
          </div>
          <button
            onClick={onCancel}
            className="close-btn"
          >
            <X size={20} />
          </button>
        </div>
        
        <p className="modal-message">{message}</p>
        
        <div className="modal-actions">
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="btn"
            style={{ 
              background: isLoading 
                ? 'linear-gradient(135deg, #fca5a5, #f87171)' 
                : 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: 'white'
            }}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
          <button
            onClick={onCancel}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
