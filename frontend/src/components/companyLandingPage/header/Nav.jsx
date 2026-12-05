import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo_white from "../../../assets/images/companyLandingpageImages/logo/logo.png";
import logo_theme from "../../../assets/images/companyLandingpageImages/logo/logo-theme.png";
import "../../../assets/styles/companyPageStyles/hamburgerMenu.css";

const Nav = () => {
  const [fixed, setFixed] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const hMenuRef = useRef();

  const handleScroll = () => {
    if (window.scrollY > 1) {
      setFixed(true);
    } else {
      setFixed(false);
    }
  };

  const sideMenuHandler = () => {
    hMenuRef.current.classList.toggle("active");
    setOpenMenu(!openMenu);
  };

  const liItemArray = [
    {
      id: 1,
      text: "خانه",
      link: "home",
    },
    {
      id: 2,
      text: "درباره ما",
      link: "about-us",
    },
    {
      id: 3,
      text: "سرویس ها",
      link: "services",
    },
    {
      id: 4,
      text: "نمونه کار ها",
      link: "samples",
    },
    {
      id: 5,
      text: "قیمت ها",
      link: "plans",
    },
    {
      id: 7,
      text: "تماس با ما",
      link: "contact-us",
    },
  ];

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="w-full absolute text-white overflow-hidden z-[2000]">
      <div
        className={`${
          fixed
            ? "fixed bg-[#000000c1]"
            : "max-sm:mt-0 xl:mt-3 max-sm:bg-[#000000c1] xl:bg-transparent "
        } transition-all w-full flex justify-center  `}
      >
        <div className="max-sm:w-full p-4 3xl:w-5/6 h-[5rem] 4xl:w-3/5 flex justify-between items-center">
          <button
            className="relative w-10 h-10 max-sm:flex lg:hidden justify-center items-center overflow-hidden"
            onClick={() => sideMenuHandler()}
          >
            <svg
              ref={hMenuRef}
              className="ham ham6 absolute w-16"
              viewBox="0 0 100 100"
            >
              <path
                className="line fill-none stroke-white stroke-[5.5] top"
                d="m 30,33 h 40 c 13.100415,0 14.380204,31.80258 6.899646,33.421777 -24.612039,5.327373 9.016154,-52.337577 -12.75751,-30.563913 l -28.284272,28.284272"
              />
              <path
                className="line fill-none stroke-white stroke-[5.5] middle"
                d="m 70,50 c 0,0 -32.213436,0 -40,0 -7.786564,0 -6.428571,-4.640244 -6.428571,-8.571429 0,-5.895471 6.073743,-11.783399 12.286435,-5.570707 6.212692,6.212692 28.284272,28.284272 28.284272,28.284272"
              />
              <path
                className="line fill-none stroke-white stroke-[5.5] bottom"
                d="m 69.575405,67.073826 h -40 c -13.100415,0 -14.380204,-31.80258 -6.899646,-33.421777 24.612039,-5.327373 -9.016154,52.337577 12.75751,30.563913 l 28.284272,-28.284272"
              />
            </svg>
          </button>
          <ul className="flex max-sm:hidden lg:flex h-16 gap-7 items-center">
            {liItemArray.map((item) => (
              <li
                key={item.id}
                className="hover:text-[#09B9BB] transition-all duration-300"
              >
                <Link to={`#${item.link}`}>{item.text}</Link>
              </li>
            ))}
          </ul>
          <Link to="/">
            <img
              className="h-10"
              src={fixed ? logo_white : logo_theme}
              alt="logo"
            />
          </Link>
        </div>
        <div className="max-sm:block lg:hidden top-[5rem] fixed w-full  transition-all text-white ">
          <div
            className={`${
              openMenu ? "max-sm:h-[9rem] sm:h-[8rem] md:h-[5rem]" : "h-0"
            } w-screen transition-all overflow-hidden border-t-[1px] bg-[#000000c1] border-[#b0b0b0c7] flex justify-center items-center`}
          >
            <ul className="w-full p-4 flex gap-6 flex-wrap  ">
              {liItemArray.map((item) => (
                <li
                  key={item.id}
                  className="hover:text-[#09B9BB] transition-all duration-300"
                >
                  <Link to={`#${item.link}`}>{item.text}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
