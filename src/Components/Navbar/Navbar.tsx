import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { useAuth } from "../../Context/useAuth";
import NavLogo from "./NavLogo";
import NavCartButton from "./NavCartButton";
import DesktopNav from "./DesktopNav";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";
import MobileSearchModal from "./MobileSearchModal";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* راست: لوگو + سبد خرید */}
            <div className="flex items-center gap-3 shrink-0">
              <NavLogo />
              <NavCartButton />
            </div>

            {/* وسط: منوی دسکتاپ + سرچ */}
            <DesktopNav />

            {/* چپ: منوی کاربر + دکمه‌های موبایل */}
            <div className="flex items-center gap-3">
              <UserMenu />

              <button
                onClick={() => setIsSearchOpen(true)}
                className="lg:hidden p-2.5 rounded-full text-text-main hover:bg-background-light hover:text-primary transition-colors"
                aria-label="جستجو"
              >
                <Search size={22} />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2.5 rounded-full text-text-main hover:bg-background-light hover:text-primary transition-colors"
                aria-label="منو"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        openAccordion={openAccordion}
        onClose={() => setIsMobileMenuOpen(false)}
        onToggleAccordion={toggleAccordion}
        onLogout={handleLogout}
      />

      <MobileSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};

export default Navbar;