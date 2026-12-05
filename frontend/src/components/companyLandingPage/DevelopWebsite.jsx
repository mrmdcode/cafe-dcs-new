import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/5.jpg";
import { Link } from "react-router-dom";

const DevelopWebsite = () => {
  return (
    <section>
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[13rem] md:h-[11rem] lg:h-[10rem] flex justify-center text-white items-center overflow-hidden"
      >
        <div className="absolute flex-warp max-sm:flex-col lg:flex-row p-4 w-full h-full bg-[#000000c1] flex justify-center items-center max-sm:gap-5 md:gap-4">
          <h2 className="max-sm:text-2xl lg:text-3xl text-center">
            طراحی وب سایت حرفه ای برای رشد کسب و کار شما
          </h2>
          <Link className="button-style text-sm hover:bg-[#09B9BB] hover:border-[#09B9BB]">
            اطلاعات بیشتر
          </Link>
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default DevelopWebsite;
