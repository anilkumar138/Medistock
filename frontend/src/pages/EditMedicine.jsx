import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function EditMedicine() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "pcs",
    expiryDate: "",
    manufacturer: "",
    batchNumber: "",
    lowStockThreshold: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/medicines/${id}`);
        const medicine = response.data.medicine;

        setFormData({
          name: medicine.name || "",
          category: medicine.category || "",
          quantity: medicine.quantity ?? "",
          unit: medicine.unit || "pcs",
          expiryDate: medicine.expiryDate
            ? medicine.expiryDate.split("T")[0]
            : "",
          manufacturer: medicine.manufacturer || "",
          batchNumber: medicine.batchNumber || "",
          lowStockThreshold:
            medicine.lowStockThreshold ?? 5,
        });
      } catch (error) {
        console.error("Get medicine error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load medicine."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMedicine();
  }, [id]);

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

    if (
      formData.quantity === "" ||
      Number(formData.quantity) < 0
    ) {
      setError("Quantity must be 0 or greater.");
      return;
    }

    if (!formData.expiryDate) {
      setError("Expiry date is required.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(`/medicines/${id}`, {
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
        response.data.message ||
          "Medicine updated successfully."
      );

      setTimeout(() => {
        navigate("/medicines");
      }, 800);
    } catch (error) {
      console.error("Update medicine error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to update medicine."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-medium text-gray-600">
            Loading medicine...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Edit Medicine
          </h1>

          <p className="mt-2 text-gray-600">
            Update your medicine information.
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

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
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
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/medicines")}
                disabled={saving}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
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

export default EditMedicine;