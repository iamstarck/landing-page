import type { RoutesProps } from "@/App";
import DashboardPage from "@/pages/DashboardPage";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import MediaPage from "@/pages/MediaPage";
import PostsPage from "@/pages/PostsPage";
import SettingsPage from "@/pages/SettingsPage";
import DashboardLayout from "@/shared/components/protected/DashboardLayout";
import ProtectedRoute from "@/shared/components/protected/ProtectedRoute";
import UsersPage from "@/shared/components/protected/UsersPage";
import { Navigate, Route, Routes } from "react-router-dom";

const AppRoutes = ({ user, setUser }: RoutesProps) => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage onLogin={setUser} />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute user={user}>
            <DashboardLayout user={user} setUser={setUser} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />

        <Route path="/admin/dashboard" element={<DashboardPage />} />
        <Route path="/admin/posts" element={<PostsPage />} />
        <Route path="/admin/media" element={<MediaPage />} />
        <Route path="/admin/users" element={<UsersPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
