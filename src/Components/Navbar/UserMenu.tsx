import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Package,
} from "lucide-react";
import { useAuth } from "../../Context/useAuth";

export default function UserMenu() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isAuthenticated = !!token && !!user;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  if (!isAuthenticated) {
    return (
      <div className="hidden lg:flex items-center gap-2">
        <Link
          to="/login"
          className="px-4 py-2 text-sm font-medium text-text-main hover:text-primary transition-colors"
        >
          ورود
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
        >
          ثبت‌نام
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden lg:flex items-center gap-2">
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-light transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <User size={18} className="text-primary" />
          </div>
          <span className="text-sm font-medium text-text-main max-w-35 truncate">
            {user?.firstName} {user?.lastName}
          </span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden">
            <div className="p-2">
              <Link
                to="/داشبورد"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-text-main hover:bg-background-light rounded-xl transition-colors"
              >
                <LayoutDashboard size={18} className="text-primary" />
                داشبورد
              </Link>
              <Link
                to="/سفارشات من"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-text-main hover:bg-background-light rounded-xl transition-colors"
              >
                <Package size={18} className="text-primary" />
                سفارشات من
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-error hover:bg-error/5 rounded-xl transition-colors"
              >
                <LogOut size={18} />
                خروج از حساب
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}