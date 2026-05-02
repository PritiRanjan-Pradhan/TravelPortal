import React from 'react';
import { formatCurrency } from '../utils/helpers';

const AddOnCard = ({ addon, onAdd }) => {
  return (
    <div className="card addon-card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="card-title mb-2">{addon.name}</h6>
            <p className="card-text text-muted mb-0">{addon.description}</p>
          </div>
          <div className="text-end">
            <h5 className="text-primary mb-2">{formatCurrency(addon.price)}</h5>
            <button 
              className="btn btn-sm btn-outline-primary"
              onClick={() => onAdd(addon)}
            >
              <i className="bi bi-plus-lg"></i> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddOnCard;
