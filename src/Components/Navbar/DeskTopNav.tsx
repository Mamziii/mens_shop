import { Link } from "react-router-dom";
import SearchBox from "../SearchBox/SearchBox";
import DesktopDropdown from "./DesktopDropdown";
import {
  mainLinks,
  clothesCategory,
  shoesCategory,
  accessoriesCategory,
} from "./navData";

export default function DesktopNav() {
  return (
    <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
      <nav>
        <ul className="flex items-center gap-7">
          <li>
            <Link
              to={mainLinks[0].to}
              className="text-sm font-medium text-text-main hover:text-primary transition-colors relative group"
            >
              {mainLinks[0].label}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>

          <DesktopDropdown
            category={clothesCategory}
            menuWidth="w-130"
            columns={4}
          />

          <DesktopDropdown category={shoesCategory} menuWidth="w-56" />

          <DesktopDropdown category={accessoriesCategory} menuWidth="w-48" />

          <li>
            <Link
              to={mainLinks[1].to}
              className="text-sm font-medium text-text-main hover:text-primary transition-colors relative group"
            >
              {mainLinks[1].label}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        </ul>
      </nav>

      <SearchBox />
    </div>
  );
}