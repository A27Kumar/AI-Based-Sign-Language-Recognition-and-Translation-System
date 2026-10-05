import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================================
// LAYOUTS
// ================================

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AppLayout from "../layouts/AppLayout";
import AdminLayout from "../layouts/AdminLayout";

// ================================
// MAIN PAGES
// ================================

import LandingPage from "../pages/Landing/LandingPage";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Recognition from "../pages/Recognition/Recognition";
import Result from "../pages/Result/Result";
import History from "../pages/History/History";
import Profile from "../pages/Profile/Profile";
import Feedback from "../pages/Feedback/Feedback";
import NotFound from "../pages/NotFound/NotFound";

// ================================
// ADMIN PAGES
// ================================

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

        {/* ================================
            LANDING
        ================================ */}

        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<LandingPage />}
          />
        </Route>


        {/* ================================
            AUTH
        ================================ */}

        <Route element={<AuthLayout />}>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

        </Route>


        {/* ================================
            APP PAGES
        ================================ */}

        {/*
          Common AppLayout:
          Sidebar + Topbar + Page Content
        */}

        <Route element={<AppLayout />}>

          {/* Dashboard */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* Recognition */}

          <Route
            path="/recognition"
            element={<Recognition />}
          />

          {/* Result */}

          <Route
            path="/result"
            element={<Result />}
          />

          {/* History */}

          <Route
            path="/history"
            element={<History />}
          />

          {/* Profile */}

          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* Feedback */}

          <Route
            path="/feedback"
            element={<Feedback />}
          />

        </Route>


        {/* ================================
            ADMIN PAGES
        ================================ */}

        {/*
          AdminLayout:
          Admin Sidebar + Admin Topbar + Admin Page Content

          Backend/JWT role protection
          baad me add karenge.
        */}

        <Route element={<AdminLayout />}>

          {/* Admin Dashboard */}

          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          {/* Admin Users */}

          <Route
            path="/admin/users"
            element={<AdminUsers />}
          />

          {/* Admin Feedback */}

          <Route
            path="/admin/feedback"
            element={<AdminFeedback />}
          />

          {/* Admin History */}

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


        {/* ================================
            404
        ================================ */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;