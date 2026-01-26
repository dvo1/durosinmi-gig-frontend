import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import { HamburgerIcon } from "../svg/wallet-icons";
import { DashboardInitializer } from "../dashboard-initializer";
import ErrorBoundary from "../error-boundary";

const DashboardLayout: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <DashboardInitializer>
      <div className="min-h-screen bg-light-rose-bg">
      {/* Mobile View */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white flex items-center justify-between px-4 z-30 lg:hidden">
        <button
          onClick={openMobileMenu}
          className="p-2 -ml-2 cursor-pointer"
          aria-label="Open menu"
        >
          <HamburgerIcon />
        </button>
        
        
        <div className="w-10" />
      </header>

      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={toggleSidebar}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={closeMobileMenu}
      />

      <main
        className={`transition-all duration-300 ease-in-out pt-16 lg:pt-0 ${
          isSidebarCollapsed ? "lg:ml-20" : "lg:ml-56"
        }`}
      >
        <div className="p-4 md:p-6 lg:p-8 ">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </div>
      </main>
      </div>
    </DashboardInitializer>
  );
};

export default DashboardLayout;
