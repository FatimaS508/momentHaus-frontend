

import { Route, Routes, Navigate } from "react-router";
import { useState, useCallback } from "react";


import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

// Public pages
import Homepage from "./pages/public/Homepage";

// Admin pages
import SignIn from "./pages/admin/SignIn";
import Overview from "./pages/admin/Overview";
import Bookings from "./pages/admin/Bookings";
import Messages from "./pages/admin/Messages";
import Packages from "./pages/admin/Packages";
import PublicEvents from "./pages/admin/PublicEvents";
import WebsiteContent from "./pages/admin/WebsiteContent";
import AddPublicEvent from "./pages/admin/AddPublicEvent";
import AdminEventDetails from "./pages/admin/PublicEventDetails";
import { Toaster } from "react-hot-toast";
import PublicLayout from "./layouts/PublicLayout";
import SplashScreen from "./pages/public/SplashScreen";
import WebsiteSettings from "./pages/admin/WebsiteSettings";


import FindUs from "./pages/public/FindUs";
import Booking from "./pages/public/Booking";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import PublicPackages from "./pages/public/Packages";
import ThankYou from "./pages/public/ThankYou";
import PublicEventDetails from "./pages/public/PublicEventDetails";
import PublicWebsiteGate from "./components/PublicWebsiteGate";



function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);
  return (

    <>
      {showSplash && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      <Routes>
        {/* Public website */}

        {/* Public website */}
        <Route element={<PublicWebsiteGate />}>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/find-us" element={<FindUs />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/public-events/:id" element={<PublicEventDetails />} />
            <Route path="/packages" element={<PublicPackages />} />
            <Route path="/thank-you" element={<ThankYou />} />
          </Route>
        </Route>


        {/* Admin sign in */}
        <Route path="/admin/sign-in" element={<SignIn />} />

        {/* Protected admin area */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<Overview />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="public-events" element={<PublicEvents />} />
          <Route path="packages" element={<Packages />} />
          <Route path="messages" element={<Messages />} />
          <Route path="website-content" element={<WebsiteContent />} />
          <Route path="public-events/new" element={<AddPublicEvent />} />
          <Route path="public-events/:id" element={<AdminEventDetails />} />
          <Route path="public-events/:id/edit" element={<AddPublicEvent />} />
          <Route path="website-settings" element={<WebsiteSettings />} />
        </Route>


      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: "Montserrat, sans-serif",
            fontSize: "14px",
            fontWeight: "500",
            color: "#6D0F26",
            background: "#FFFFFF",
            padding: "16px 20px",
            border: "1px solid #E8D9DD",
            borderLeft: "5px solid #6D0F26",
            borderRadius: "10px",
            boxShadow: "0 5px 18px rgba(109, 15, 38, 0.10)",
            minWidth: "320px",
          },
          success: {
            iconTheme: {
              primary: "#6D0F26",
              secondary: "#FFFFFF",
            },
          },
          error: {
            iconTheme: {
              primary: "#A83245",
              secondary: "#FFFFFF",
            },
          },
        }}
      /></>
  );

}

export default App;
