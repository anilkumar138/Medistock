import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import UseMedicineModal from "../components/UseMedicineModal";
import Footer from "../components/Footer";

function Medicines() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [stockFilter, setStockFilter] = useState(
    searchParams.get("stock") || "ALL"
  );

  const [expiryFilter, setExpiryFilter] = useState(
    searchParams.get("expiry") || "ALL"
  );

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/medicines");

      setMedicines(response.data.medicines || []);
    } catch (error) {
      console.error("Get medicines error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load medicines."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const updateUrlFilters = (
    newSearch,
    newStockFilter,
    newExpiryFilter
  ) => {
    const params = {};

    if (newSearch.trim()) {
      params.search = newSearch.trim();
    }

    if (newStockFilter !== "ALL") {
      params.stock = newStockFilter;
    }

    if (newExpiryFilter !== "ALL") {
      params.expiry = newExpiryFilter;
    }

    setSearchParams(params);
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;

    setSearch(value);

    updateUrlFilters(
      value,
      stockFilter,
      expiryFilter
    );
  };

  const handleStockFilterChange = (event) => {
    const value = event.target.value;

    setStockFilter(value);

    updateUrlFilters(
      search,
      value,
      expiryFilter
    );
  };

  const handleExpiryFilterChange = (event) => {
    const value = event.target.value;

    setExpiryFilter(value);

    updateUrlFilters(
      search,
      stockFilter,
      value
    );
  };

  const handleUsageSuccess = () => {
    fetchMedicines();
  };

  const handleDelete = async (medicine) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${medicine.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(medicine._id);
      setError("");

      await api.delete(`/medicines/${medicine._id}`);

      setMedicines((previous) =>
        previous.filter(
          (item) => item._id !== medicine._id
        )
      );
    } catch (error) {
      console.error("Delete medicine error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to delete medicine."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMedicines = medicines.filter((medicine) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      !searchText ||
      medicine.name?.toLowerCase().includes(searchText) ||
      medicine.category?.toLowerCase().includes(searchText) ||
      medicine.manufacturer?.toLowerCase().includes(searchText) ||
      medicine.batchNumber?.toLowerCase().includes(searchText);

    const matchesStock =
      stockFilter === "ALL" ||
      medicine.stockStatus === stockFilter;

    const matchesExpiry =
      expiryFilter === "ALL" ||
      medicine.expiryStatus === expiryFilter;

    return matchesSearch && matchesStock && matchesExpiry;
  });

  const clearFilters = () => {
    setSearch("");
    setStockFilter("ALL");
    setExpiryFilter("ALL");
    setSearchParams({});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-medium text-gray-600">
            Loading medicines...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Medicines
            </h1>

            <p className="mt-2 text-gray-600">
              Search and manage your medicine inventory.
            </p>
          </div>

          <Link
            to="/medicines/add"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add Medicine
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="search"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Search
              </label>

              <input
                id="search"
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search medicine..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="stockFilter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Stock Status
              </label>

              <select
                id="stockFilter"
                value={stockFilter}
                onChange={handleStockFilterChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                <option value="ALL">All Stock</option>
                <option value="IN_STOCK">In Stock</option>
                <option value="LOW_STOCK">Low Stock</option>
                <option value="OUT_OF_STOCK">
                  Out of Stock
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="expiryFilter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Expiry Status
              </label>

              <select
                id="expiryFilter"
                value={expiryFilter}
                onChange={handleExpiryFilterChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                <option value="ALL">All Expiry</option>
                <option value="SAFE">Safe</option>
                <option value="EXPIRING_SOON">
                  Expiring Soon
                </option>
                <option value="EXPIRED">Expired</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing {filteredMedicines.length} of{" "}
              {medicines.length} medicines
            </p>

            {(search ||
              stockFilter !== "ALL" ||
              expiryFilter !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <h2 className="text-xl font-semibold text-gray-800">
              No matching medicines
            </h2>

            <p className="mt-2 text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-white shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Medicine
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Quantity
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Expiry
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {filteredMedicines.map((medicine) => (
                    <tr key={medicine._id}>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">
                          {medicine.name}
                        </div>

                        <div className="text-sm text-gray-500">
                          {medicine.category || "Other"}
                        </div>
                      </td>

                      <td className="px-6 py-4 font-medium">
                        {medicine.quantity} {medicine.unit}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                          {medicine.stockStatus}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        {new Date(
                          medicine.expiryDate
                        ).toLocaleDateString()}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                          {medicine.expiryStatus}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {/* View */}
                          <Link
                            to={`/medicines/${medicine._id}`}
                            className="rounded-lg bg-purple-100 px-3 py-2 text-sm font-medium text-purple-700 hover:bg-purple-200"
                          >
                            View
                          </Link>

                          {/* Use */}
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedMedicine(medicine)
                            }
                            disabled={medicine.quantity === 0}
                            className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Use
                          </button>

                          {/* Edit */}
                          <Link
                            to={`/medicines/${medicine._id}/edit`}
                            className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                          >
                            Edit
                          </Link>

                          {/* History */}
                          <Link
                            to={`/medicines/${medicine._id}/history`}
                            className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                          >
                            History
                          </Link>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(medicine)
                            }
                            disabled={
                              deletingId === medicine._id
                            }
                            className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deletingId === medicine._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {selectedMedicine && (
        <UseMedicineModal
          medicine={selectedMedicine}
          onClose={() => setSelectedMedicine(null)}
          onSuccess={handleUsageSuccess}
        />
      )}
        <Footer />
    </div>
  );
}

export default Medicines;