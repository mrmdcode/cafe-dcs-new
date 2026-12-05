import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#09B9BB] gap-1 py-4  flex flex-col justify-center items-center">
      <div className="flex">
        <Link className="p-2 group transition-all duration-300 hover:bg-white rounded-full">
          <FaLinkedin className="text-white group-hover:text-[#09B9BB] duration-300 transition-all min-h-[1.4rem] min-w-[1.4rem] max-w-[1.4rem] max-h-[1.4rem]" />
        </Link>
        <Link className="p-2 group transition-all duration-300 hover:bg-white rounded-full">
          <FaInstagram className="text-white group-hover:text-[#09B9BB] duration-300 transition-all min-h-[1.4rem] min-w-[1.4rem] max-w-[1.4rem] max-h-[1.4rem]" />
        </Link>
        <Link className="p-2 group transition-all duration-300 hover:bg-white rounded-full">
          <FaTelegram className="text-white group-hover:text-[#09B9BB] duration-300 transition-all min-h-[1.4rem] min-w-[1.4rem] max-w-[1.4rem] max-h-[1.4rem]" />
        </Link>
        <Link
          to="tel:+989389512885"
          className="p-2 group transition-all duration-300 hover:bg-white rounded-full"
        >
          <FaPhoneAlt className="text-white group-hover:text-[#09B9BB] duration-300 transition-all min-h-[1.4rem] min-w-[1.4rem] max-w-[1.4rem] max-h-[1.4rem]" />
        </Link>
      </div>
      <p className="text-center text-white">© تمای حقوق این سایت محفوظ است</p>
    </footer>
  );
};

export default Footer;
