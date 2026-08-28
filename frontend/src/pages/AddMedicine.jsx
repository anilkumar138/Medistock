import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function AddMedicine() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "pcs",
    expiryDate: "",
    manufacturer: "",
    batchNumber: "",
    lowStockThreshold: "5",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Medicine name is required.");
      return;
    }

    if (formData.quantity === "" || Number(formData.quantity) < 0) {
      setError("Quantity must be 0 or greater.");
      return;
    }

    if (!formData.expiryDate) {
      setError("Expiry date is required.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/medicines", {
        name: formData.name.trim(),
        category: formData.category.trim(),
        quantity: Number(formData.quantity),
        unit: formData.unit.trim() || "pcs",
        expiryDate: formData.expiryDate,
        manufacturer: formData.manufacturer.trim(),
        batchNumber: formData.batchNumber.trim(),
        lowStockThreshold:
          formData.lowStockThreshold === ""
            ? 5
            : Number(formData.lowStockThreshold),
      });

      setSuccess(
        response.data.message || "Medicine added successfully."
      );

      setFormData({
        name: "",
        category: "",
        quantity: "",
        unit: "pcs",
        expiryDate: "",
        manufacturer: "",
        batchNumber: "",
        lowStockThreshold: "5",
      });

      setTimeout(() => {
        navigate("/medicines");
      }, 800);
    } catch (error) {
      console.error("Add medicine error:", error);

      const message =
        error.response?.data?.message ||
        "Unable to add medicine.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Add Medicine
          </h1>

          <p className="mt-2 text-gray-600">
            Add a new medicine to your inventory.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow sm:p-8">
          {error && (
            <div className="mb-6 rounded-lg bg-red-100 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-green-700">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Medicine Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Medicine Name *
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Paracetamol"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Category + Unit */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Category
                </label>

                <input
                  id="category"
                  name="category"
                  type="text"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Tablet"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="unit"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Unit
                </label>

                <input
                  id="unit"
                  name="unit"
                  type="text"
                  value={formData.unit}
                  onChange={handleChange}
                  placeholder="pcs"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Quantity + Low Stock Threshold */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quantity"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Quantity *
                </label>

                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="0"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 10"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="lowStockThreshold"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Low Stock Threshold
                </label>

                <input
                  id="lowStockThreshold"
                  name="lowStockThreshold"
                  type="number"
                  min="0"
                  value={formData.lowStockThreshold}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Expiry Date */}
            <div>
              <label
                htmlFor="expiryDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Expiry Date *
              </label>

              <input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Manufacturer */}
            <div>
              <label
                htmlFor="manufacturer"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Manufacturer
              </label>

              <input
                id="manufacturer"
                name="manufacturer"
                type="text"
                value={formData.manufacturer}
                onChange={handleChange}
                placeholder="e.g. ABC Pharma"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Batch Number */}
            <div>
              <label
                htmlFor="batchNumber"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Batch Number
              </label>

              <input
                id="batchNumber"
                name="batchNumber"
                type="text"
                value={formData.batchNumber}
                onChange={handleChange}
                placeholder="e.g. PCT001"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Adding..." : "Add Medicine"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/medicines")}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default AddMedicine;