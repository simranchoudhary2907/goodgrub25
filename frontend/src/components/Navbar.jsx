import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("home");
  const [openDropdown, setOpenDropdown] = useState(null); // which dropdown is open

  // Auto-highlight based on scroll position and URL hash
  useEffect(() => {
    const anchorIds = Array.from(document.querySelectorAll('a[href^="#"]'))
      .map((a) => a.getAttribute("href")?.slice(1))
      .filter((id) => !!id);

    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveItem(visible.target.id);
        }
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: [0.15, 0.3, 0.6],
      }
    );

    anchorIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && !observed.has(el)) {
        observer.observe(el);
        observed.add(el);
      }
    });

    const handleHashChange = () => {
      const id = window.location.hash.replace("#", "");
      if (id) setActiveItem(id);
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // toggle dropdown manually
  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  // Helper function to determine text color based on active state
  const getTextColor = (itemName, isDropdown = false) => {
    if (activeItem === itemName) {
      return "text-red-700 font-semibold";
    }
    
    // Check if any dropdown option is active
    if (isDropdown) {
      const dropdownOptions = {
        features: ["dashboard", "ngos", "beneficiary", "support", "activity-log"],
        events: ["campus-events"]
      };
      
      if (dropdownOptions[itemName]?.includes(activeItem)) {
        return "text-red-700 font-semibold"; // Red for active dropdown parent
      }
    }
    
    return "text-black font-medium hover:text-red-700 hover:font-semibold";
  };

  // Helper function to determine dropdown option color
  const getDropdownOptionColor = (optionName) => {
    if (activeItem === optionName) {
      return "text-green-600 font-semibold"; // Green for active dropdown option
    }
    return "text-gray-700 hover:text-green-600 hover:font-semibold";
  };

  return (
    <header className="navbar sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto pl-4 pr-16">
        <div className="flex justify-between items-center h-16">
          {/* Left spacer (no logo) */}
          <div className="flex items-center min-w-[1rem]" />

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <a
                href="#home"
                onClick={() => setActiveItem("home")}
                className={`${
                  activeItem === "home"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium hover:text-red-700 hover:font-semibold"
                } px-3 py-2 text-sm transition-colors`}
              >
                Home
              </a>

              {/* Features Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("features")}
                  className={`${getTextColor("features", true)} px-3 py-2 text-sm transition-colors flex items-center`}
                >
                  Features
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openDropdown === "features" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2">
                    <a
                      onClick={() => navigate("/dashboard")}
                      className={`block px-4 py-2 hover:bg-gray-100 cursor-pointer ${getDropdownOptionColor("dashboard")}`}
                    >
                      Dashboard
                    </a>
                    <a
                      href="#ngos"
                      className={`block px-4 py-2 hover:bg-gray-100 ${getDropdownOptionColor("ngos")}`}
                    >
                      NGO's
                    </a>
                    <a
                      href="#beneficiary"
                      className={`block px-4 py-2 hover:bg-gray-100 ${getDropdownOptionColor("beneficiary")}`}
                    >
                      Beneficiary
                    </a>
                    <a
                      href="#support"
                      className={`block px-4 py-2 hover:bg-gray-100 ${getDropdownOptionColor("support")}`}
                    >
                      Support
                    </a>
                    <a
                      href="#activity-log"
                      className={`block px-4 py-2 hover:bg-gray-100 ${getDropdownOptionColor("activity-log")}`}
                    >
                      Activity Log
                    </a>
                  </div>
                )}
              </div>

              {/* Events Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("events")}
                  className={`${getTextColor("events", true)} px-3 py-2 text-sm transition-colors flex items-center`}
                >
                  Events
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openDropdown === "events" && (
                  <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-md py-2">
                    <a
                      href="#campus-events"
                      className={`block px-4 py-2 hover:bg-gray-100 ${getDropdownOptionColor("campus-events")}`}
                    >
                      Campus Events & Reminders
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#impact"
                onClick={() => setActiveItem("impact")}
                className={`${
                  activeItem === "impact"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium hover:text-red-700 hover:font-semibold"
                } px-3 py-2 text-sm transition-colors`}
              >
                Impact
              </a>
              <a
                href="#work"
                onClick={() => setActiveItem("how")}
                className={`${
                  activeItem === "how"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium hover:text-red-700 hover:font-semibold"
                } px-3 py-2 text-sm transition-colors`}
              >
                How It Works
              </a>
              <a
                href="#contact"
                onClick={() => setActiveItem("contact")}
                className={`${
                  activeItem === "contact"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium hover:text-red-700 hover:font-semibold"
                } px-3 py-2 text-sm transition-colors`}
              >
                Contact
              </a>
              <a
                href="#about"
                onClick={() => setActiveItem("about")}
                className={`${
                  activeItem === "about"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium hover:text-red-700 hover:font-semibold"
                } px-3 py-2 text-sm transition-colors`}
              >
                About Us
              </a>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={() => navigate("/login")} 
              className="btn-glossy cursor-pointer"
            >
              LOG IN
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-800 hover:text-gray-600 p-2 rounded-md"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 rounded-lg mt-2 shadow-lg">
              <a
                href="#home"
                onClick={() => setActiveItem("home")}
                className={`${
                  activeItem === "home"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium"
                } block px-3 py-2 rounded-md text-base`}
              >
                Home
              </a>

              {/* Mobile Features Dropdown */}
              <div>
                <p className="px-3 py-2 font-semibold">Features</p>
                <div className="pl-6 space-y-1">
                  <a onClick={() => navigate("/dashboard")} className={`block px-3 py-1 cursor-pointer ${getDropdownOptionColor("dashboard")}`}>
                    Dashboard
                  </a>
                  <a href="#ngos" className={`block px-3 py-1 ${getDropdownOptionColor("ngos")}`}>
                    NGO's
                  </a>
                  <a href="#beneficiary" className={`block px-3 py-1 ${getDropdownOptionColor("beneficiary")}`}>
                    Beneficiary
                  </a>
                  <a href="#support" className={`block px-3 py-1 ${getDropdownOptionColor("support")}`}>
                    Support
                  </a>
                  <a href="#activity-log" className={`block px-3 py-1 ${getDropdownOptionColor("activity-log")}`}>
                    Activity Log
                  </a>
                </div>
              </div>

              {/* Mobile Events Dropdown */}
              <div>
                <p className="px-3 py-2 font-semibold">Events</p>
                <div className="pl-6 space-y-1">
                  <a href="#campus-events" className={`block px-3 py-1 ${getDropdownOptionColor("campus-events")}`}>
                    Campus Events & Reminders
                  </a>
                </div>
              </div>

              <a
                href="#impact"
                onClick={() => setActiveItem("impact")}
                className={`${
                  activeItem === "impact"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium"
                } block px-3 py-2 rounded-md text-base`}
              >
                Impact
              </a>
              {/* <a
                href="#work"
                onClick={() => setActiveItem("work")}
                className={`${
                  activeItem === "work" ? "text-red-700 font-semibold" : "text-black"
                } block px-3 py-2 rounded-md text-base`}
              >
                How It Works
              </a> */}

              <a
                href="#work"
                onClick={() => setActiveItem("work")}
                className={`${
                  activeItem === "work"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium"
                } block px-3 py-2 rounded-md text-base`}
              >
                How It Works
              </a>

              <a
                href="#contact"
                onClick={() => setActiveItem("contact")}
                className={`${
                  activeItem === "contact"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium"
                } block px-3 py-2 rounded-md text-base`}
              >
                Contact
              </a>
              <a
                href="#about"
                onClick={() => setActiveItem("about")}
                className={`${
                  activeItem === "about"
                    ? "text-red-700 font-semibold"
                    : "text-black font-medium"
                } block px-3 py-2 rounded-md text-base`}
              >
                About Us
              </a>

              <div className="pt-4">
                <button 
                  onClick={() => navigate("/login")} 
                  className="btn-glossy w-full cursor-pointer"
                >
                  LOG IN
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
