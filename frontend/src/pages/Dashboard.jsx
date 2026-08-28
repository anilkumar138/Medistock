import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [medicines, setMedicines] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const [dashboardResponse, medicinesResponse] =
        await Promise.all([
          api.get("/dashboard"),
          api.get("/medicines"),
        ]);

      setDashboard(dashboardResponse.data);
      setMedicines(medicinesResponse.data.medicines || []);
    } catch (error) {
      console.error("Dashboard error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-medium text-gray-600">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="rounded-xl bg-red-100 px-6 py-5 text-center text-red-700">
            <p className="font-semibold">
              Unable to load dashboard
            </p>

            <p className="mt-1">{error}</p>

            <button
              type="button"
              onClick={() => fetchDashboard()}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const summary = dashboard?.summary || {};
  const recentUsage = dashboard?.recentUsage || [];

  const lowStockMedicines = medicines.filter(
    (medicine) => medicine.stockStatus === "LOW_STOCK"
  );

  const outOfStockMedicines = medicines.filter(
    (medicine) => medicine.stockStatus === "OUT_OF_STOCK"
  );

  const expiringSoonMedicines = medicines.filter(
    (medicine) => medicine.expiryStatus === "EXPIRING_SOON"
  );

  const expiredMedicines = medicines.filter(
    (medicine) => medicine.expiryStatus === "EXPIRED"
  );

  const hasAlerts =
    lowStockMedicines.length > 0 ||
    outOfStockMedicines.length > 0 ||
    expiringSoonMedicines.length > 0 ||
    expiredMedicines.length > 0;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              MediStock Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
              Overview of your medicine inventory
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchDashboard(true)}
            disabled={refreshing}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/medicines"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Total Medicines
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              {summary.totalMedicines ?? 0}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              View all medicines →
            </p>
          </Link>

          <Link
            to="/medicines"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Total Stock
            </p>

            <p className="mt-2 text-3xl font-bold text-green-600">
              {summary.totalStock ?? 0}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              View inventory →
            </p>
          </Link>

          <Link
            to="/medicines?stock=LOW_STOCK"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Low Stock
            </p>

            <p className="mt-2 text-3xl font-bold text-yellow-600">
              {summary.lowStockCount ?? 0}
            </p>
          </Link>

          <Link
            to="/medicines?stock=OUT_OF_STOCK"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Out of Stock
            </p>

            <p className="mt-2 text-3xl font-bold text-red-600">
              {summary.outOfStockCount ?? 0}
            </p>
          </Link>

          <Link
            to="/medicines?expiry=EXPIRED"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Expired
            </p>

            <p className="mt-2 text-3xl font-bold text-red-600">
              {summary.expiredCount ?? 0}
            </p>
          </Link>

          <Link
            to="/medicines?expiry=EXPIRING_SOON"
            className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-medium text-gray-500">
              Expiring Soon
            </p>

            <p className="mt-2 text-3xl font-bold text-orange-500">
              {summary.expiringSoonCount ?? 0}
            </p>
          </Link>
        </div>

        {/* Attention Section */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Attention Required
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Medicines that may need your attention.
            </p>
          </div>

          {!hasAlerts ? (
            <div className="rounded-xl bg-green-50 p-6 text-center text-green-700 shadow">
              <p className="text-lg font-semibold">
                Everything looks good ✅
              </p>

              <p className="mt-1 text-sm">
                No stock or expiry alerts right now.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Low Stock */}
              <div className="rounded-xl bg-yellow-50 p-6 shadow">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-yellow-800">
                    ⚠️ Low Stock
                  </h3>

                  <span className="rounded-full bg-yellow-200 px-3 py-1 text-xs font-bold text-yellow-800">
                    {lowStockMedicines.length}
                  </span>
                </div>

                {lowStockMedicines.length === 0 ? (
                  <p className="text-sm text-yellow-700">
                    No low-stock medicines.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {lowStockMedicines.slice(0, 5).map((medicine) => (
                      <Link
                        key={medicine._id}
                        to={`/medicines/${medicine._id}/edit`}
                        className="flex items-center justify-between rounded-lg bg-white p-4 hover:shadow"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">
                            {medicine.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            Threshold: {medicine.lowStockThreshold}{" "}
                            {medicine.unit}
                          </p>
                        </div>

                        <p className="font-bold text-yellow-700">
                          {medicine.quantity} {medicine.unit}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Out of Stock */}
              <div className="rounded-xl bg-red-50 p-6 shadow">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-red-800">
                    🔴 Out of Stock
                  </h3>

                  <span className="rounded-full bg-red-200 px-3 py-1 text-xs font-bold text-red-800">
                    {outOfStockMedicines.length}
                  </span>
                </div>

                {outOfStockMedicines.length === 0 ? (
                  <p className="text-sm text-red-700">
                    No medicines are out of stock.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {outOfStockMedicines.slice(0, 5).map((medicine) => (
                      <Link
                        key={medicine._id}
                        to={`/medicines/${medicine._id}/edit`}
                        className="block rounded-lg bg-white p-4 hover:shadow"
                      >
                        <p className="font-semibold text-gray-900">
                          {medicine.name}
                        </p>

                        <p className="mt-1 text-sm text-red-600">
                          Out of stock
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Expiring Soon */}
              <div className="rounded-xl bg-orange-50 p-6 shadow">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-orange-800">
                    🟠 Expiring Soon
                  </h3>

                  <span className="rounded-full bg-orange-200 px-3 py-1 text-xs font-bold text-orange-800">
                    {expiringSoonMedicines.length}
                  </span>
                </div>

                {expiringSoonMedicines.length === 0 ? (
                  <p className="text-sm text-orange-700">
                    No medicines are expiring soon.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {expiringSoonMedicines.slice(0, 5).map((medicine) => (
                      <Link
                        key={medicine._id}
                        to={`/medicines/${medicine._id}/edit`}
                        className="flex items-center justify-between rounded-lg bg-white p-4 hover:shadow"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">
                            {medicine.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            Expiry:{" "}
                            {new Date(
                              medicine.expiryDate
                            ).toLocaleDateString()}
                          </p>
                        </div>

                        <p className="font-bold text-orange-700">
                          {medicine.daysUntilExpiry} days
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Expired */}
              <div className="rounded-xl bg-red-50 p-6 shadow">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-red-800">
                    🔴 Expired
                  </h3>

                  <span className="rounded-full bg-red-200 px-3 py-1 text-xs font-bold text-red-800">
                    {expiredMedicines.length}
                  </span>
                </div>

                {expiredMedicines.length === 0 ? (
                  <p className="text-sm text-red-700">
                    No expired medicines.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {expiredMedicines.slice(0, 5).map((medicine) => (
                      <Link
                        key={medicine._id}
                        to={`/medicines/${medicine._id}/edit`}
                        className="block rounded-lg bg-white p-4 hover:shadow"
                      >
                        <p className="font-semibold text-gray-900">
                          {medicine.name}
                        </p>

                        <p className="mt-1 text-sm text-red-600">
                          Expired on{" "}
                          {new Date(
                            medicine.expiryDate
                          ).toLocaleDateString()}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Recent Usage */}
        <section className="mt-8 rounded-xl bg-white shadow">
          <div className="flex flex-col gap-3 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Recent Usage
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Recently used medicines
              </p>
            </div>

            <Link
              to="/history"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              View all history →
            </Link>
          </div>

          {recentUsage.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">
              No medicine usage recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {recentUsage.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.medicine?.name || "Unknown medicine"}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {item.medicine?.category || "N/A"} •{" "}
                      {item.medicine?.unit || "units"}
                    </p>

                    {item.note && (
                      <p className="mt-1 text-sm text-gray-600">
                        {item.note}
                      </p>
                    )}
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-semibold text-red-600">
                      -{item.quantityUsed}{" "}
                      {item.medicine?.unit || "units"}
                    </p>

                    <p className="text-xs text-gray-400">
                      {new Date(item.usedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;