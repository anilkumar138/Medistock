import { useState } from "react";
import api from "../services/api";

function UseMedicineModal({ medicine, onClose, onSuccess }) {
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    const usedQuantity = Number(quantity);

    if (!Number.isInteger(usedQuantity) || usedQuantity < 1) {
      setError("Quantity must be at least 1.");
      return;
    }

    if (usedQuantity > medicine.quantity) {
      setError(
        `Only ${medicine.quantity} ${medicine.unit || "units"} available.`
      );
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        `/medicines/${medicine._id}/use`,
        {
          quantity: usedQuantity,
          note: note.trim(),
        }
      );

      onSuccess(response.data);
      onClose();
    } catch (error) {
      console.error("Use medicine error:", error);

      const message =
        error.response?.data?.message ||
        "Unable to use medicine.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Use Medicine
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {medicine.name} — {medicine.quantity}{" "}
            {medicine.unit || "units"} available
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="usageQuantity"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Quantity Used
            </label>

            <input
              id="usageQuantity"
              type="number"
              min="1"
              max={medicine.quantity}
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              placeholder={`Maximum ${medicine.quantity}`}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="usageNote"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Note
            </label>

            <textarea
              id="usageNote"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Optional note"
              rows="3"
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Use Medicine"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UseMedicineModal;