import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import AddMedicine from "./pages/AddMedicine";
import MedicineDetails from "./pages/MedicineDetails";
import EditMedicine from "./pages/EditMedicine";
import UsageHistory from "./pages/UsageHistory";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/medicines"
            element={<Medicines />}
          />

          <Route
            path="/medicines/add"
            element={<AddMedicine />}
          />

          {/* Medicine Details */}
          <Route
            path="/medicines/:id"
            element={<MedicineDetails />}
          />

          {/* Edit Medicine */}
          <Route
            path="/medicines/:id/edit"
            element={<EditMedicine />}
          />

          {/* All Usage History */}
          <Route
            path="/history"
            element={<UsageHistory />}
          />

          {/* Medicine-specific Usage History */}
          <Route
            path="/medicines/:id/history"
            element={<UsageHistory />}
          />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;