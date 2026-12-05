import { STORAGE_URL } from "../../../utils/api";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../../../assets/styles/clientPagesStyles/nav.css";
import { GoChevronDown, GoChevronUp } from "react-icons/go";

const Nav = ({ data }) => {
  const [sideMenuIsOpen, setSideMenuIsOpen] = useState(false);
  const [bookingDropdownIsOpen, setBookingDropdownIsOpen] = useState(false);
  const [isFixed, setFixed] = useState(false);
  const hMenuRef = useRef();
  const location = useLocation();

  const showSideMenuHandler = () => {
    hMenuRef.current.classList.toggle("active");
    setSideMenuIsOpen(!sideMenuIsOpen);
  };

  const handleScroll = () => {
    if (window.scrollY > 1) {
      setFixed(true);
    } else {
      setFixed(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setBookingDropdownIsOpen(false);
    setSideMenuIsOpen(false);
    hMenuRef.current.classList.remove("active");
  }, [location]);

  return (
    <>
      <nav className="absolute z-50 w-full">
        <div
          className={`max-sm:hidden lg:block w-full duration-300 transition-all ${
            isFixed ? " fixed bg-[#182123] bg-blur" : "mt-6"
          }`}
        >
          <ul
            className={`h-full w-full flex items-center justify-center gap-12 ${
              isFixed ? "text-[15x]" : " text-[18px]"
            }`}
          >
            <li>
              <Link className="hover:text-brand transition-all duration-300">
                خانه
              </Link>
            </li>
            <li>
              <Link
                to="menu"
                className="hover:text-brand transition-all duration-300"
              >
                منو
              </Link>
            </li>
            <Link to="">
              <img
                className={`${isFixed ? "h-[6rem]" : "h-[7rem]"}`}
                src={`${STORAGE_URL}${data.image}`}
                alt="cinema-cafe-logo"
              />
            </Link>
            <li className="relative group cursor-pointer ">
              <p className="hover:text-brand transition-all duration-300 py-1">
                رزرو
              </p>
              <ul className="w-36 text-sm top-8 bg-gray-800 absolute group-hover:flex flex-col hidden">
                <li className="hover:bg-brand transition-all duration-300 border-b-[1px] border-b-[#b9b9b9dd]">
                  <Link to="booking-vip" className="p-2">
                    رزرو VIP
                  </Link>
                </li>
                <li className="hover:bg-brand transition-all duration-300 ">
                  <Link className="p-2" to="booking-cafe">
                    رزرو کافه
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link
                to="about-us"
                className="hover:text-brand transition-all duration-300"
              >
                درباره ما
              </Link>
            </li>
          </ul>
        </div>
        <div
          className={`w-screen lg:hidden duration-300 transition-all ${
            isFixed ? "fixed bg-[#182123] bg-blur" : ""
          }`}
        >
          <div className="w-full z-10 p-4 flex justify-between items-center">
            <button
              onClick={() => showSideMenuHandler()}
              className="w-9 h-9 flex justify-center items-center overflow-hidden relative"
            >
              <svg
                ref={hMenuRef}
                className="ham hamRotate ham4 w-[170%] absolute"
                viewBox="0 0 100 100"
              >
                <path
                  className="line fill-none stroke-[5.5] stroke-white top"
                  d="m 70,33 h -40 c 0,0 -8.5,-0.149796 -8.5,8.5 0,8.649796 8.5,8.5 8.5,8.5 h 20 v -20"
                />
                <path
                  className="line fill-none stroke-[5.5] stroke-white middle"
                  d="m 70,50 h -40"
                />
                <path
                  className="line fill-none stroke-[5.5] stroke-white bottom"
                  d="m 30,67 h 40 c 0,0 8.5,0.149796 8.5,-8.5 0,-8.649796 -8.5,-8.5 -8.5,-8.5 h -20 v 20"
                />
              </svg>
            </button>
            <Link to="">
              <img
                className="h-14"
                src={`${STORAGE_URL}${data.image}`}
                alt="cinema-cafe-logo"
              />
            </Link>
          </div>
          <div
            className={`${
              sideMenuIsOpen ? "h-[25rem]" : "h-0"
            }  w-full transition-all duration-[400ms] -z-10 bg-[#212529] absolute top-0 overflow-hidden`}
          >
            <ul className="w-full h-full py-28 px-5 flex flex-col gap-2">
              <Link to="">
                <li className="hover:bg-[#1d2023] hover:text-brand py-2 px-1 transition-all duration-300 w-full border-b-[1px] border-b-[#454444dd]">
                  خانه
                </li>
              </Link>
              <Link to="menu">
                <li className="hover:bg-[#1d2023] hover:text-brand py-2 px-1 transition-all duration-300 w-full border-b-[1px] border-b-[#454444dd]">
                  منو
                </li>
              </Link>
              <li className="hover:bg-[#1d2023] w-full border-b-[1px] border-b-[#454444dd] group:">
                <div
                  className="w-full group flex justify-between items-center"
                  onClick={() =>
                    setBookingDropdownIsOpen(!bookingDropdownIsOpen)
                  }
                >
                  <p className="group-hover:text-brand transition-all py-2 px-1 duration-300">
                    رزرو
                  </p>
                  {bookingDropdownIsOpen ? (
                    <GoChevronUp size={20} />
                  ) : (
                    <GoChevronDown size={20} />
                  )}
                </div>
                <ul
                  className={`text-sm px-3 w-full overflow-hidden transition-all duration-300 ${
                    bookingDropdownIsOpen ? "h-20 " : "h-0"
                  }`}
                >
                  <Link to="booking-vip">
                    <li className="py-2 px-1 hover:text-brand transition-all duration-300 border-b-[1px] border-b-[#454444dd]">
                      رزرو VIP
                    </li>
                  </Link>
                  <Link to="booking-cafe">
                    <li className="py-3 px-1 hover:text-brand transition-all duration-300">
                      رزرو کافه
                    </li>
                  </Link>
                </ul>
              </li>
              <Link to="about-us">
                <li className="hover:bg-[#1d2023] hover:text-brand py-2 px-1 transition-all duration-300 w-full border-b-[1px] border-b-[#454444dd]">
                  درباره ما
                </li>
              </Link>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
