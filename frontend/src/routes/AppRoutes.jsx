import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AppLayout from "../layouts/AppLayout";

// Pages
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

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= LANDING ================= */}

        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<LandingPage />}
          />
        </Route>


        {/* ================= AUTH ================= */}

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


        {/* ================= APP PAGES ================= */}

        {/*
          Common AppLayout:
          Sidebar + Topbar + Page Content

          Ab Dashboard bhi isi common layout ke andar hai.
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


        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;