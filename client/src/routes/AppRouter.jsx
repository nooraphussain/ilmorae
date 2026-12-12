import { Routes, Route } from "react-router";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

// Route protection
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// Public pages
import HomePage from "../pages/public/HomePage";
import AboutPage from "../pages/public/AboutPage";
import CoursesPage from "../pages/public/CoursesPage";
import ContactPage from "../pages/public/ContactPage";

// Auth pages
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";

// Dashboard pages
import StudentDashboard from "../pages/student/StudentDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";

// Other pages
import NotFoundPage from "../pages/NotFoundPage";
import UnauthorizedPage from "../pages/UnauthorizedPage";

import { ROUTES } from "./routeConfig";

// Temporary authentication state for routing tests.
// Replace this with AuthContext when authentication is implemented.
const demoAuth = {
  isAuthenticated: false,
  user: null,
};

function AppRouter() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      {/* AUTH ROUTES */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route
          path={ROUTES.FORGOT_PASSWORD}
          element={<ForgotPasswordPage />}
        />
      </Route>

      {/* PROTECTED ROUTES */}
      <Route
        element={
          <ProtectedRoute
            isAuthenticated={demoAuth.isAuthenticated}
          />
        }
      >
        {/* STUDENT ROUTES */}
        <Route
          element={
            <RoleRoute
              user={demoAuth.user}
              allowedRoles={["student"]}
            />
          }
        >
          <Route path="/student" element={<StudentLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
          </Route>
        </Route>

        {/* ADMIN ROUTES */}
        <Route
          element={
            <RoleRoute
              user={demoAuth.user}
              allowedRoles={["admin"]}
            />
          }
        >
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
          </Route>
        </Route>
      </Route>

      {/* UNAUTHORIZED */}
      <Route
        path={ROUTES.UNAUTHORIZED}
        element={<UnauthorizedPage />}
      />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;