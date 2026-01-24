import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { sidebarItems, sidebarLogoutItem } from "../../data";
import {
  WalletPageLogo,
  ExposeFullSidebarIcon,
  CloseIcon,
} from "../svg/wallet-icons";
interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar = ({ isCollapsed, onToggle, isMobileOpen, onMobileClose }: SidebarProps) => {
const navigate = useNavigate();

  const location = useLocation();

  return (
    <>
      {/* worked on the Mobile Overlay here */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}


      <aside
        className={`
          fixed left-0 top-0 h-screen bg-white flex flex-col z-50
          transition-all duration-300 ease-in-out
          w-64
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          ${isCollapsed ? "lg:w-20" : "lg:w-56"}
        `}
      >
    
        <div className="relative flex items-center justify-center py-6">
          <div className="flex items-center justify-center cursor-pointer " onClick={() => navigate('/')}>
            <WalletPageLogo />
          </div>

        
          <button
            onClick={onMobileClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 lg:hidden cursor-pointer"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>

          {/* did this Toggle Button for pc view  */}
          <button
            onClick={onToggle}
            className={`absolute -right-6 top-1/2 -translate-y-1/2 transition-transform duration-300 cursor-pointer hidden lg:block ${
              isCollapsed ? "rotate-0" : "rotate-180"
            }`}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ExposeFullSidebarIcon />
          </button>
        </div>

   
        <nav className="flex-1 flex flex-col px-4 py-6 space-y-2">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onMobileClose}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`flex items-center justify-center w-5 h-5 shrink-0 ${
                    isActive ? "[&_svg]:opacity-100 [&_path]:opacity-100" : ""
                  }`}
                >
                  <Icon />
                </div>
               
                <span
                  className={`text-sm font-medium whitespace-nowrap transition-opacity duration-200 ${
                    isActive ? "text-text-dark" : "text-text-muted"
                  } ${isCollapsed ? "lg:hidden" : "lg:block"}`}
                >
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-4 pb-8">
          <NavLink
            to={sidebarLogoutItem.path}
            onClick={onMobileClose}
            className="flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-red-50 group"
          >
            <div className="flex items-center justify-center w-5 h-5 shrink-0">
              <sidebarLogoutItem.icon />
            </div>
            <span
              className={`text-sm font-medium text-[#EB5757] whitespace-nowrap ${
                isCollapsed ? "lg:hidden" : "lg:block"
              }`}
            >
              {sidebarLogoutItem.label}
            </span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
