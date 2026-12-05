import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/6.jpg";
import { Link } from "react-router-dom";

const PlansSuggestion = () => {
  return (
    <section>
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[13rem] md:h-[11rem] lg:h-[10rem] flex justify-center text-white items-center overflow-hidden"
      >
        <div className="bg-[#09b8bbed] absolute flex-warp max-sm:flex-col lg:flex-row p-4 w-full h-full flex justify-center items-center max-sm:gap-5 md:gap-4">
          <h2 className="max-sm:text-2xl lg:text-3xl text-center">
            پلن ها را خریداری کنید و کار خود را آغاز کنید
          </h2>
          <Link className="bg-white text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white hover:border-white">
            اطلاعات بیشتر
          </Link>
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default PlansSuggestion;
