import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../Context/CartContext";

type NavCartButtonProps = {
  className?: string;
  onClick?: () => void;
};

export default function NavCartButton({
  className = "",
  onClick,
}: NavCartButtonProps) {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      to="/cart"
      onClick={onClick}
      className={`relative p-2.5 rounded-full text-text-main hover:bg-background-light hover:text-primary transition-colors ${className}`}
    >
      <ShoppingCart size={22} />
      {cartCount > 0 && (
        <span className="absolute -top-0.5 -left-1 w-5 h-5 flex items-center justify-center bg-primary text-white text-[11px] font-bold rounded-full">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </Link>
  );
}