
import { Outlet } from "react-router";

import PublicNavbar from "../components/public/PublicNavbar";
import PublicFooter from "../components/public/PublicFooter";
import WhatsAppButton from "../components/public/WhatsAppButton";

const PublicLayout = () => {
  return (
    <div className="public-layout">
      <PublicNavbar />

      <main className="public-main">
        <Outlet />
      </main>

      <PublicFooter />

      <WhatsAppButton />
    </div>
  );
};

export default PublicLayout;
