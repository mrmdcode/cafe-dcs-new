import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/2.jpg";
import { Link } from "react-router-dom";

const AboutUsSection = () => {
  return (
    <section id="about-us">
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[25rem] xl:h-[20rem] flex justify-center bg- text-white items-center overflow-hidden"
      >
        <div className="bg-[#09b9bbe6] p-2 absolute w-full h-full flex flex-col gap-5 items-center justify-center ">
          <h2 className="text-center max-sm:text-3xl xl:text-4xl section-title-divider font-semibold before:bg-white after:bg-[#09B9BB]">
            ما آنچه را که شما نیاز دارید در اختیار داریم!
          </h2>
          <p className="text-center max-sm:w-full sm:w-3/4 3xl:w-3/5 4xl:w-2/5">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
          </p>
          <Link className="bg-white text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white hover:border-white">
            شروع کنید!
          </Link>
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default AboutUsSection;
