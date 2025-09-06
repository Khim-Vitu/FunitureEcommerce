import { Link } from "react-router";
import { Armchair, Check, Info } from "lucide-react";

const Navbar = () => {
  return (
    <div>
      <div className="navbar_top flex items-center justify-center bg-[#272343] py-2">
        <div className="lg:container flex justify-between items-center">
          <p className="flex items-center gap-2 text-sm font-inter font-normal text-white capitalize">
            <Check />
            Free shipping on all orders over $50
          </p>
          <div className="navbar_top_right flex items-center gap-6">
            <select
              defaultValue="English"
              className="bg-transparent h-[30px] w-[70px] text-sm font-inter font-normal capitalize text-white border-none"
            >
              <option value="English">English</option>
              <option value="Khmer">Khmer</option>
            </select>
          </div>
          <button aria-label="FAQs page link">
            <Link
              to="/faqs"
              className="text-sm font-inter font-normal capitalize text-white"
            >
              FAQs
            </Link>
          </button>
          <button aria-label="Help page link">
            <Info />
            <Link
              to="/help"
              className="text-sm font-inter font-normal capitalize text-white"
            >
              Need Help?
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
