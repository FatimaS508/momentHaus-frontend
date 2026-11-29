
import { NavLink, Outlet, useNavigate } from "react-router";
import {
  LayoutDashboard,
  CalendarDays,
  Camera,
  Package,
  MessageSquare,
  PanelsTopLeft,
  Settings,
  LogOut,
  UserRound,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./AdminLayout.css";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/sign-in", { replace: true });
  };

  const menuItems = [
    {
      name: "Overview",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Bookings",
      path: "/admin/bookings",
      icon: CalendarDays,
    },
    {
      name: "Public Events",
      path: "/admin/public-events",
      icon: Camera,
    },
    {
      name: "Packages",
      path: "/admin/packages",
      icon: Package,
    },
    {
      name: "Messages",
      path: "/admin/messages",
      icon: MessageSquare,
    },
    {
      name: "Website Content",
      path: "/admin/website-content",
      icon: PanelsTopLeft,
    },
    {
      name: "Website Settings",
      path: "/admin/website-settings",
      icon: Settings,
    },
  ];

  return (
    <div className="admin-layout">

      {/* Header */}
      <header className="admin-header">
        <div className="admin-brand">
          <div className="admin-logo">
            <img src="/images/MH_logo.png" alt="Moment Haus" />
          </div>

          <div className="admin-brand-text">
            <h2>Moment Haus</h2>
            <span>ADMINISTRATION</span>
          </div>
        </div>

        <div className="admin-header-right">
          <div className="admin-user">
            <div className="admin-user-avatar">
              <UserRound size={18} />
            </div>

            <div className="admin-user-info">
              <strong>
                {user?.firstName} {user?.lastName}
              </strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="admin-body">

        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="admin-sidebar-heading">
            <span>WORKSPACE</span>
          </div>

          <nav className="admin-nav">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    isActive
                      ? "admin-nav-link active"
                      : "admin-nav-link"
                  }
                >
                  <Icon size={18} strokeWidth={1.7} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="admin-sidebar-footer">
            <span>✧</span>
            <p>Made to remember</p>
          </div>
        </aside>

        {/* Page Content */}
        <main className="admin-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;


