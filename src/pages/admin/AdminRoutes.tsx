import { Route, Routes } from "react-router-dom";
import AdminLogin from "./AdminLogin";
import Overview from "./Overview";
import Users from "./Users";
import Journals from "./Journals";
import Destinations from "./Destinations";
import Comments from "./Comments";
import Reports from "./Reports";
import Announcements from "./Announcements";
import AdminSettings from "./AdminSettings";
import NotFound from "../NotFound";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route index element={<Overview />} />
      <Route path="users" element={<Users />} />
      <Route path="journals" element={<Journals />} />
      <Route path="destinations" element={<Destinations />} />
      <Route path="comments" element={<Comments />} />
      <Route path="reports" element={<Reports />} />
      <Route path="announcements" element={<Announcements />} />
      <Route path="settings" element={<AdminSettings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
