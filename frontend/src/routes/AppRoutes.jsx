
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AppLayout from "../layouts/AppLayout";
import AdminLayout from "../layouts/AdminLayout";

// Route Protection
import RequireAdmin from "./RequireAdmin";

// Main Pages
import LandingPage from "../pages/Landing/LandingPage";
import Login from "../pages/Login/Login";
import AdminLogin from "../pages/Login/AdminLogin";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Recognition from "../pages/Recognition/Recognition";
import Result from "../pages/Result/Result";
import History from "../pages/History/History";
import Profile from "../pages/Profile/Profile";
import Feedback from "../pages/Feedback/Feedback";
import NotFound from "../pages/NotFound/NotFound";

// Admin Pages
import AdminDashboard from "../pages/Admin/AdminDashboard/AdminDashboard";
import AdminUsers from "../pages/Admin/AdminUsers/AdminUsers";
import AdminFeedback from "../pages/Admin/AdminFeedback/AdminFeedback";
import AdminHistory from "../pages/Admin/AdminHistory/AdminHistory";
import AdminLogs from "../pages/Admin/AdminLogs/AdminLogs";
import AdminRecognition from "../pages/Admin/AdminDashboard/AdminRecognition";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>

        {/* User Authentication Pages */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Standalone Admin Login — no AuthLayout wrapper */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* User Application Pages */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/recognition" element={<Recognition />} />
          <Route path="/result" element={<Result />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/feedback" element={<Feedback />} />
        </Route>

        {/* Protected Admin Pages */}
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/users"
              element={<AdminUsers />}
            />

            <Route
              path="/admin/feedback"
              element={<AdminFeedback />}
            />

            <Route
              path="/admin/history"
              element={<AdminHistory />}
            />

            <Route
              path="/admin/logs"
              element={<AdminLogs />}
            />

            <Route
              path="/admin/recognition"
              element={<AdminRecognition />}
            />
          </Route>
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
