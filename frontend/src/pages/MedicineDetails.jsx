import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import UseMedicineModal from "../components/UseMedicineModal";
import Footer from "../components/Footer";

function MedicineDetails() {
  const { id } = useParams();

  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showUseModal, setShowUseModal] = useState(false);

  const fetchMedicine = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/medicines/${id}`);

      setMedicine(response.data.medicine);
    } catch (error) {
      console.error("Get medicine error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load medicine details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicine();
  }, [id]);

  const handleUsageSuccess = () => {
    setShowUseModal(false);
    fetchMedicine();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-medium text-gray-600">
            Loading medicine details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !medicine) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <main className="mx-auto max-w-4xl px-4 py-8">
          <div className="rounded-xl bg-red-100 p-6 text-red-700">
            <h1 className="text-xl font-bold">
              Unable to load medicine
            </h1>

            <p className="mt-2">
              {error || "Medicine not found."}
            </p>

            <Link
              to="/medicines"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            >
              Back to Medicines
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const stockStatus =
    medicine.quantity === 0
      ? "OUT_OF_STOCK"
      : medicine.quantity <= medicine.lowStockThreshold
      ? "LOW_STOCK"
      : "IN_STOCK";

  const today = new Date();
  const expiryDate = new Date(medicine.expiryDate);

  const differenceInTime =
    expiryDate.getTime() - today.getTime();

  const daysUntilExpiry = Math.ceil(
    differenceInTime / (1000 * 60 * 60 * 24)
  );

  const expiryStatus =
    daysUntilExpiry < 0
      ? "EXPIRED"
      : daysUntilExpiry <= 30
      ? "EXPIRING_SOON"
      : "SAFE";

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">
              Medicine Details
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              {medicine.name}
            </h1>

            <p className="mt-2 text-gray-600">
              {medicine.category || "Other"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowUseModal(true)}
              disabled={medicine.quantity === 0}
              className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Use Medicine
            </button>

            <Link
              to={`/medicines/${medicine._id}/edit`}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Edit
            </Link>

            <Link
              to={`/medicines/${medicine._id}/history`}
              className="rounded-lg bg-gray-700 px-5 py-3 font-semibold text-white hover:bg-gray-800"
            >
              Usage History
            </Link>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm font-medium text-gray-500">
              Available Quantity
            </p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {medicine.quantity} {medicine.unit}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm font-medium text-gray-500">
              Stock Status
            </p>

            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                stockStatus === "OUT_OF_STOCK"
                  ? "bg-red-100 text-red-700"
                  : stockStatus === "LOW_STOCK"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {stockStatus}
            </span>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm font-medium text-gray-500">
              Expiry Status
            </p>

            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                expiryStatus === "EXPIRED"
                  ? "bg-red-100 text-red-700"
                  : expiryStatus === "EXPIRING_SOON"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {expiryStatus}
            </span>
          </div>
        </div>

        {/* Medicine Information */}
        <div className="mt-8 rounded-xl bg-white shadow">
          <div className="border-b border-gray-200 px-6 py-5">
            <h2 className="text-xl font-semibold text-gray-900">
              Medicine Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">
                Medicine Name
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Category
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.category || "Other"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Quantity
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.quantity} {medicine.unit}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Low Stock Threshold
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.lowStockThreshold} {medicine.unit}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Expiry Date
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {expiryDate.toLocaleDateString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Days Until Expiry
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {daysUntilExpiry}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Manufacturer
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.manufacturer || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Batch Number
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.batchNumber || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Created
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.createdAt
                  ? new Date(
                      medicine.createdAt
                    ).toLocaleString()
                  : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Last Updated
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {medicine.updatedAt
                  ? new Date(
                      medicine.updatedAt
                    ).toLocaleString()
                  : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="mt-6">
          <Link
            to="/medicines"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            ← Back to Medicines
          </Link>
        </div>
      </main>
      <Footer />

      {showUseModal && (
        <UseMedicineModal
          medicine={medicine}
          onClose={() => setShowUseModal(false)}
          onSuccess={handleUsageSuccess}
        />
      )}
    </div>
  );
}

export default MedicineDetails;