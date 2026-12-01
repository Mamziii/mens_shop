import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import type { NavCategory } from "./navData";

type DesktopDropdownProps = {
  category: NavCategory;
  menuWidth?: string;
  columns?: 1 | 2 | 3 | 4;
};

export default function DesktopDropdown({
  category,
  menuWidth = "w-48",
  columns = 1,
}: DesktopDropdownProps) {
  const gridClass =
    columns === 4
      ? "grid grid-cols-4 gap-6"
      : columns === 3
        ? "grid grid-cols-3 gap-4"
        : columns === 2
          ? "grid grid-cols-2 gap-4"
          : "";

  return (
    <li className="relative group">
      <button className="flex items-center gap-1 text-sm font-medium text-text-main hover:text-primary transition-colors">
        {category.label}
        <ChevronDown
          size={14}
          className="group-hover:rotate-180 transition-transform duration-200"
        />
      </button>

      <div
        className={`absolute top-full right-0 mt-3 ${menuWidth} bg-card border border-border rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-4`}
      >
        {columns > 1 ? (
          <div className={gridClass}>
            {Array.from({ length: columns }).map((_, colIndex) => {
              const itemsPerCol = Math.ceil(category.items.length / columns);
              const colItems = category.items.slice(
                colIndex * itemsPerCol,
                (colIndex + 1) * itemsPerCol
              );
              return (
                <ul key={colIndex} className="space-y-2">
                  {colItems.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block text-sm text-text-main hover:text-primary py-1 hover:bg-gray-100 p-2 rounded-md"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
        ) : (
          <ul className="space-y-2">
            {category.items.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="block text-sm text-text-main hover:text-primary py-1.5 hover:bg-gray-100 p-2 rounded-md"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}