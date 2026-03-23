import React, { useState } from "react";
import Spinner from "../Spinner";

const ConfirmModal = ({ 
  title = "Confirm Action", 
  message = "Are you sure?", 
  onClose, 
  onConfirm,
  // loading: externalLoading = false,
}) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (onConfirm) {
      // setLoading(true);
      await onConfirm();
      // setLoading(false);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" 
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-6 w-96 max-w-full shadow-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* {(loading || externalLoading) && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
            <Spinner />
          </div>
        )} */}
        <h2 className="text-xl font-bold mb-4" aria-label="Contact Number">{title}</h2>
        <p className="mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 border rounded-xl" aria-label="Contact Delete"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700" aria-label="Confirm Delete"
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
