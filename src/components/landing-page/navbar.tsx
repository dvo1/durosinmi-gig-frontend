import { useState, useEffect } from "react";
import {
  NavbarLogo,
  ChevronDownIcon,
  HamburgerIcon,
  CloseIcon,
} from "../svg/navbar-icons";
import { Button } from "../ui/button";
import type { NavItemProps } from "../../models/navbar";
import { navItems } from "../../data";

const NavItem = ({ label, hasDropdown = false, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 font-semibold text-text-dark hover:text-primary transition-colors cursor-pointer"
  >
    <span>{label}</span>
    {hasDropdown && (
      <span className="flex items-center justify-center">
        <ChevronDownIcon />
      </span>
    )}
  </button>
);

const MobileNavItem = ({
  label,
  hasDropdown = false,
  onClick,
}: NavItemProps) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between py-4 px-2 font-semibold text-text-dark hover:text-primary hover:bg-gray-50 transition-all cursor-pointer border-b border-gray-100"
  >
    <span className="text-lg">{label}</span>
    {hasDropdown && (
      <span className="flex items-center justify-center -rotate-90">
        <ChevronDownIcon />
      </span>
    )}
  </button>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav className="w-full bg-navbar-bg px-4 md:px-6 py-3 relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <NavbarLogo />

          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <NavItem
                key={item.label}
                label={item.label}
                hasDropdown={item.hasDropdown}
              />
            ))}
          </div>

          <div className="hidden lg:block">
            <Button variant="primary" size="md">
              Sign In
            </Button>
          </div>

          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-text-dark hover:text-primary transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </nav>

      {/* This is the Mobile Menu Overlay Section*/}
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-50 lg:hidden transform transition-transform duration-300 ease-out shadow-2xl ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <button
            onClick={closeMenu}
            className="p-2 text-text-dark hover:text-primary transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Drawer Content done here */}
        <div className="flex flex-col h-[calc(100%-80px)]">
          <div className="flex-1 overflow-y-auto px-4 py-2">
            {navItems.map((item) => (
              <MobileNavItem
                key={item.label}
                label={item.label}
                hasDropdown={item.hasDropdown}
                onClick={closeMenu}
              />
            ))}
          </div>

          {/*  Sign In Button for Mobile*/}
          <div className="p-4 border-t border-gray-100">
            <Button variant="primary" size="lg" className="w-full">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
