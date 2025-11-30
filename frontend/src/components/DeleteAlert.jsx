import React from 'react'

const DeleteAlert = ({ content, onDelete, onCancel, confirmText = "Delete", showCancel = true }) => {
  return (
    <div>
      <p className="text-sm">{content}</p>
      <div className="flex justify-end gap-3 mt-6">
        {showCancel && onCancel && (
          <button 
            type="button"
            className="add-btn" 
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
        <button 
          type="button"
          className="add-btn add-btn-fill" 
          onClick={onDelete}
        >
          {confirmText}
        </button>
      </div>
    </div>
  )
}

export default DeleteAlert