import { Link } from "react-router-dom";
import {
  X,
  User,
  LogOut,
  LayoutDashboard,
  Package,
  ShoppingCart,
} from "lucide-react";
import { useAuth } from "../../Context/useAuth";
import { useCart } from "../../Context/CartContext";
import NavLogo from "./NavLogo";
import MobileAccordion from "./MobileAccordion";
import {
  mainLinks,
  clothesCategory,
  shoesCategory,
  accessoriesCategory,
} from "./navData";

type MobileMenuProps = {
  isOpen: boolean;
  openAccordion: string | null;
  onClose: () => void;
  onToggleAccordion: (id: string) => void;
  onLogout: () => void;
};

export default function MobileMenu({
  isOpen,
  openAccordion,
  onClose,
  onToggleAccordion,
  onLogout,
}: MobileMenuProps) {
  const { user, token } = useAuth();
  const { cart } = useCart();
  const isAuthenticated = !!token && !!user;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-card shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-border bg-background-light">
          <NavLogo onClick={onClose} />
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-card text-text-secondary"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col p-4 gap-1 overflow-y-auto flex-1">
          {mainLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="px-4 py-3.5 hover:bg-background-light rounded-xl font-medium"
            >
              {link.label}
            </Link>
          ))}

          <MobileAccordion
            category={clothesCategory}
            isOpen={openAccordion === clothesCategory.id}
            onToggle={() => onToggleAccordion(clothesCategory.id)}
            onLinkClick={onClose}
          />

          <MobileAccordion
            category={shoesCategory}
            isOpen={openAccordion === shoesCategory.id}
            onToggle={() => onToggleAccordion(shoesCategory.id)}
            onLinkClick={onClose}
          />

          <MobileAccordion
            category={accessoriesCategory}
            isOpen={openAccordion === accessoriesCategory.id}
            onToggle={() => onToggleAccordion(accessoriesCategory.id)}
            onLinkClick={onClose}
          />

          <div className="border-t border-border my-3" />

          {isAuthenticated ? (
            <>
              <Link
                to="/داشبورد"
                onClick={onClose}
                className="px-4 py-3.5 flex items-center gap-3 hover:bg-background-light rounded-xl"
              >
                <LayoutDashboard size={18} className="text-primary" />
                داشبورد
              </Link>

              <Link
                to="/سفارشات من"
                onClick={onClose}
                className="px-4 py-3.5 flex items-center gap-3 hover:bg-background-light rounded-xl"
              >
                <Package size={18} className="text-primary" />
                سفارشات من
              </Link>

              <Link
                to="/cart"
                onClick={onClose}
                className="px-4 py-3.5 flex items-center gap-3 hover:bg-background-light rounded-xl"
              >
                <ShoppingCart size={18} className="text-primary" />
                سبد خرید
                {cartCount > 0 && (
                  <span className="mr-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={onLogout}
                className="px-4 py-3.5 flex items-center gap-3 hover:bg-error/5 text-error rounded-xl w-full text-right"
              >
                <LogOut size={18} />
                خروج از حساب
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={onClose}
                className="px-4 py-3.5 flex items-center gap-3 hover:bg-background-light rounded-xl"
              >
                <User size={18} className="text-primary" />
                ورود به حساب
              </Link>

              <Link
                to="/register"
                onClick={onClose}
                className="mx-4 mt-2 py-3 text-center bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
              >
                ثبت‌نام
              </Link>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}