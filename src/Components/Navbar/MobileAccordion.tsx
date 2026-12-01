import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import type { NavCategory } from "./navData";

type MobileAccordionProps = {
  category: NavCategory;
  isOpen: boolean;
  onToggle: () => void;
  onLinkClick: () => void;
};

export default function MobileAccordion({
  category,
  isOpen,
  onToggle,
  onLinkClick,
}: MobileAccordionProps) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-background-light rounded-xl font-medium"
      >
        <span>{category.label}</span>
        <ChevronDown
          size={18}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pr-6 pb-2 space-y-1">
          {category.items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={onLinkClick}
              className="block px-4 py-2.5 text-sm text-text-secondary hover:text-primary rounded-lg"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}