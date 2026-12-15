import { lazy, Suspense, useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import { AuthProvider } from "@/contexts/AuthProvider";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/layout/Header";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const Explore = lazy(() => import("./pages/Explore"));
const JournalDetail = lazy(() => import("./pages/JournalDetail"));
const TravelerProfile = lazy(() => import("./pages/TravelerProfile"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationDetail = lazy(() => import("./pages/DestinationDetail"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

const DashboardOverview = lazy(() => import("./pages/dashboard/Overview"));
const DashboardJournals = lazy(() => import("./pages/dashboard/Journals"));
const DashboardJournalEditor = lazy(() => import("./pages/dashboard/JournalEditor"));
const DashboardMap = lazy(() => import("./pages/dashboard/TripsMap"));
const DashboardFeed = lazy(() => import("./pages/dashboard/Feed"));
const DashboardSocial = lazy(() => import("./pages/dashboard/Social"));
const DashboardBookmarks = lazy(() => import("./pages/dashboard/Bookmarks"));
const DashboardNotifications = lazy(() => import("./pages/dashboard/Notifications"));
const DashboardSettings = lazy(() => import("./pages/dashboard/Settings"));

// The admin screens use static data and have no server-side authorization.
const Admin = import.meta.env.DEV ? lazy(() => import("./pages/admin/AdminRoutes")) : null;

function DashboardRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function PageRoutes() {
  const { pathname } = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (navigation !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigation]);

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/journal/:id" element={<JournalDetail />} />
      <Route path="/traveler/:username" element={<TravelerProfile />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destinations/:id" element={<DestinationDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/dashboard" element={<DashboardRoute />}>
        <Route index element={<DashboardOverview />} />
        <Route path="journals" element={<DashboardJournals />} />
        <Route path="journals/:id/edit" element={<DashboardJournalEditor />} />
        <Route path="map" element={<DashboardMap />} />
        <Route path="feed" element={<DashboardFeed />} />
        <Route path="social" element={<DashboardSocial />} />
        <Route path="bookmarks" element={<DashboardBookmarks />} />
        <Route path="notifications" element={<DashboardNotifications />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
      {Admin && <Route path="/admin/*" element={<Admin />} />}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LazyMotion features={domAnimation} strict>
        <BrowserRouter>
          <Header />
          <Suspense fallback={<p role="status" className="py-32 text-center text-forest">Loading…</p>}>
            <PageRoutes />
          </Suspense>
        </BrowserRouter>
      </LazyMotion>
    </AuthProvider>
  );
}
