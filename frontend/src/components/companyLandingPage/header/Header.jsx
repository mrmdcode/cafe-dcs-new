import Nav from "./Nav";
import { Link } from "react-router-dom";
import video from "../../../assets/videos/video.mp4";

const Header = () => {
  return (
    <header id="home" className="w-full">
      <Nav />
      <div className="w-full flex justify-center text-white items-center bg-cover overflow-hidden max-sm:h-[50rem] 3xl:h-[59.8rem]">
        <div className="h-full">
          <video
            className="object-cover w-full h-full fixed top-0 left-0 z-[-1000]"
            autoPlay
            muted
            loop
          >
            <source src={video} type="video/mp4" />
          </video>
        </div>
        <div className="w-full h-full flex items-center justify-center bg-[#00000092]">
          <div className="max-sm:w-full md2:w-3/4 xl:w-3/5 2xl:w-1/2 3xl:w-3/5 4xl:w-2/5 p-5 flex flex-col gap-5 items-center justify-center">
            <h1 className="max-sm:text-[1.8rem] max-sm4:text-[2.6rem] md2:text-[3rem] xl:text-6xl section-title-divider before:bg-white after:bg-[#09B9BB] font-black">
              طرح <span className="text-[#09B9BB]">مورد علاقه</span> شما
            </h1>
            <p className="text-center">
              راه اندازی بوت استرپ می تواند به شما در ایجاد وب سایت های بهتر با
              استفاده از چارچوب CSS بوت استرپ کمک کند! فقط قالب خود را بارگیری
              کرده و بدون هیچ رشته ای شروع به کار کنید!
            </p>
            <Link className="button-style text-sm hover:bg-[#09B9BB] hover:border-[#09B9BB]">
              اطلاعات بیشتر
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
