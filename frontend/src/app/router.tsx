import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import { Protected } from "../features/auth/components/Protecd";
import { useAuth } from "../features/auth/hooks/useAuth";
import CourseHomePage from "../features/course/pages/CourseHomePage";
import PaymentHistoryPage from "../features/payment/pages/PaymentHistoryPage";
import LeaderboardPage from "../features/leaderboard/pages/LeaderboardPage";
import Home from "../components/Home/Home";
import CallbackPage from "../components/Callback/CallbackPage";
import CoursesPage from "../components/Courses/CoursesPage";
import ProfilePage from "../components/Profile/ProfilePage";

export default function AppRouter() {
  const { handleGetMe } = useAuth();

  useEffect(() => {
    void handleGetMe();
  }, [handleGetMe]);

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route
        element={
          <Protected>
            <DashboardLayout />
          </Protected>
        }
      >
        <Route path="/home" element={<CourseHomePage />} />
        <Route path="/payments" element={<PaymentHistoryPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Route>

      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/request-callback" element={<CallbackPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
