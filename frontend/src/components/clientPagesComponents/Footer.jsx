import { STORAGE_URL } from "../../utils/api";
import { Link } from "react-router-dom";
import { RiInstagramFill } from "react-icons/ri";
import { BsTelegram } from "react-icons/bs";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaPhoneFlip } from "react-icons/fa6";

const Footer = ({ data }) => {
  return (
    <footer className="w-full bg-[#182123] p-2 flex justify-evenly items-center">
      <div className="max-sm:w-full h-full 4xl:w-4/5 p-8 flex max-sm:flex-col lg:flex-row max-sm:gap-4 lg:gap-0 justify-between items-center relative flex-wrap">
        <div className="max-sm:w-full lg:w-2/5 flex flex-col gap-2 max-sm:text-center lg:text-start">
          <h3 className="text-xl">آدرس ما</h3>
          <p>{data.template_data.address}</p>
          <p>{data.informationPhone}</p>
        </div>
        <img
          className="max-sm:static lg:absolute m-auto left-0 right-0"
          src={`${STORAGE_URL}${data.image}`}
          alt="logo"
        />
        <div className="flex gap-2 ">
          <Link
            to={`https://instagram.com/${data.informationSmIns}`}
            className="p-1 hover:text-brand"
          >
            <RiInstagramFill
              className=" transition-all duration-300"
              size={20}
            />
          </Link>
          <Link
            to={`https://t.me/${data.informationSmTel}`}
            className="p-1 hover:text-brand"
          >
            <BsTelegram className=" transition-all duration-300" size={20} />
          </Link>
          <Link
            to={`tel:${data.informationSmWh}`}
            className="p-1 hover:text-brand"
          >
            <IoLogoWhatsapp
              className=" transition-all duration-300"
              size={20}
            />
          </Link>
          <Link
            to={`tel:${data.informationPhone}`}
            className="p-1 hover:text-brand"
          >
            <FaPhoneFlip className=" transition-all duration-300" size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
