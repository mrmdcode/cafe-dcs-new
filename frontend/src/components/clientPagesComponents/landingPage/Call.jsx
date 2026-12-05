import { FaPhoneFlip } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Call = ({data}) => {
  return (
    <section className="bg-[#18191B] w-full flex justify-center items-center p-9">
      <div className="flex  gap-6 flex-wrap max-sm:justify-center lg:justify-around h-full items-center w-full">
        <div className="flex justify-center items-center gap-3">
          <FaPhoneFlip
            className="max-sm:text-2xl md:text-2xl text-brand"
          />
          <p className="max-sm:text-sm sm:text-base max-sm:w-52 sm:w-auto">
            همین حالا با ما تماس بگیرید و از پیشنهادات ویژه برخوردار شوید!
          </p>
        </div>
        <Link to={`tel:${data.informationPhone}`} className="max-sm:text-sm sm:text-base transition-all duration-200 border border-brand hover:bg-brand hover:text-white text-brand py-2 max-sm:px-6 max-sm2:px-8 rounded-3xl">
          همین حالا تماس بگیرید
        </Link>
      </div>
    </section>
  );
};

export default Call;
