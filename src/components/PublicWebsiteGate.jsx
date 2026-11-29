
import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import api from "../services/api";
import TemporaryPage from "../pages/public/TemporaryPage";

function PublicWebsiteGate() {
  const [mode, setMode] = useState(null);
  const [temporaryPage, setTemporaryPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWebsiteSettings = async () => {
      try {
        const response = await api.get("/website-settings/public");

        setMode(response.data.mode);
        setTemporaryPage(response.data.temporaryPage);
      } catch (error) {
        console.error("Failed to load website settings:", error);
        setMode("normal");
      } finally {
        setLoading(false);
      }
    };

    fetchWebsiteSettings();
  }, []);

  if (loading) {
    return null;
  }

  if (mode === "temporary") {
    return <TemporaryPage settings={temporaryPage} />;
  }

  if (mode === "maintenance") {
    return <TemporaryPage settings={{
      title: "We'll Be Back Soon!",
      description: "Our website is currently undergoing maintenance.",
      theme: "burgundy",
      showLogo: true,
    }} />;
  }

  return <Outlet />;
}

export default PublicWebsiteGate;
