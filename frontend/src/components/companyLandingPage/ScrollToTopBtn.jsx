import { useEffect, useState } from "react";
import { IoChevronUp } from "react-icons/io5";

const ScrollToTopBtn = () => {
  const [isFixed, setFixed] = useState(false);

  const handleScroll = () => {
    if (window.scrollY >= 200) {
      setFixed(true);
    } else {
      setFixed(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
  }, []);
  return (
    <button
      onClick={scrollToTop}
      className={`bg-[#333] duration-500 w-10 h-10 flex transition-all fixed bottom-6 text-center right-6 justify-center items-center z-[2000] ${
        isFixed ? "opacity-1 visible" : "opacity-0 invisible"
      }`}
    >
      <IoChevronUp className="text-white" size={20} />
    </button>
  );
};

export default ScrollToTopBtn;
