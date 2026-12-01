import { Link } from "react-router-dom";

type NavLogoProps = {
  className?: string;
  onClick?: () => void;
};

export default function NavLogo({ className = "", onClick }: NavLogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`flex items-center gap-2.5 group ${className}`}
    >
      <span className="text-xl lg:text-2xl font-bold tracking-wide group-hover:text-primary-dark transition-colors">
        <span className="text-primary">ves</span>
        <span className="text-accent">per</span>
      </span>
    </Link>
  );
}