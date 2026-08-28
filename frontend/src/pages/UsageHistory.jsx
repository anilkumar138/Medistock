import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function UsageHistory() {
  const { id } = useParams();

  const [history, setHistory] = useState([]);
  const [medicineName, setMedicineName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      let response;

      if (id) {
        // History for one medicine
        response = await api.get(`/medicines/${id}/history`);

        setHistory(response.data.history || []);
        setMedicineName(response.data.medicine?.name || "");
      } else {
        // History for all medicines
        response = await api.get("/history");

        setHistory(response.data.history || []);
        setMedicineName("");
      }
    } catch (error) {
      console.error("Get history error:", error);

      const message =
        error.response?.data?.message ||
        "Unable to load usage history.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-lg font-medium text-gray-600">
            Loading usage history...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {id && medicineName
              ? `${medicineName} - Usage History`
              : "Usage History"}
          </h1>

          <p className="mt-2 text-gray-600">
            {id
              ? "Usage records for this medicine."
              : "View your medicine usage records."}
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {history.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <h2 className="text-xl font-semibold text-gray-800">
              No usage history
            </h2>

            <p className="mt-2 text-gray-500">
              No medicine usage records found.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-white shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Medicine
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Quantity Used
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Note
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Date & Time
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {history.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">
                          {item.medicine?.name || medicineName || "Unknown"}
                        </div>

                        <div className="text-sm text-gray-500">
                          {item.medicine?.unit || "pcs"}
                        </div>
                      </td>

                      <td className="px-6 py-4 text-gray-700">
                        {item.medicine?.category || "Other"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="font-semibold text-red-600">
                          -{item.quantityUsed}{" "}
                          {item.medicine?.unit || "pcs"}
                        </span>
                      </td>

                      <td className="max-w-xs px-6 py-4 text-gray-600">
                        {item.note || "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(item.usedAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default UsageHistory;