import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/4.jpg";
import { Link } from "react-router-dom";

const ReadyTowork = () => {
  return (
    <section>
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[10rem] xl:h-[12rem] flex justify-center text-white items-center overflow-hidden"
      >
        <div className="absolute flex-warp max-sm:flex-col md:flex-row p-4 w-full h-full bg-[#000000c1] flex justify-center items-center max-sm:gap-5 md:gap-4">
          <h2 className="max-sm:text-2xl md:text-3xl text-center">
            آماده همکاری هستم
          </h2>
          <Link className="button-style text-sm hover:bg-[#09B9BB] hover:border-[#09B9BB]">
            شروع کنید
          </Link>
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default ReadyTowork;
