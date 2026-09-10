import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";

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
          <Route path="/" element={<LandingPage />} />
        </Route>


        {/* ================= AUTH ================= */}

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>


        {/* ================= DASHBOARD ================= */}

        <Route path="/dashboard" element={<Dashboard />} />


        {/* ================= APP PAGES ================= */}

        <Route path="/recognition" element={<Recognition />} />
        <Route path="/result" element={<Result />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feedback" element={<Feedback />} />


        {/* ================= 404 ================= */}

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;