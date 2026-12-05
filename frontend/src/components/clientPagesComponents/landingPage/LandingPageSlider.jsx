import slide1 from "../../../assets/images/clientImages/landingpage/header/slide-1.jpg";
import slide2 from "../../../assets/images/clientImages/landingpage/header/slide-2.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, EffectFade } from "swiper/modules";
import "../../../assets/styles/clientPagesStyles/headerSwiper.css";
import "swiper/css/effect-fade";
import { ParallaxBanner } from "react-scroll-parallax";
import { Link } from "react-router-dom";

const LandingPageSlider = ({ data }) => {
  return (
    <section className="w-full flex justify-center items-center">
      <Swiper
        speed={1000}
        loop={true}
        effect={"fade"}
        autoplay={{
          delay: 3500,
          pauseOnMouseEnter: true,
        }}
        modules={[EffectFade, Autoplay]}
        className="mySwiper"
        allowTouchMove={false}
      >
        <SwiperSlide className="w-20 flex justify-center items-center overflow-x-hidden">
          <ParallaxBanner
            layers={[{ image: slide1, speed: -20 }]}
            className="w-full max-sm:h-[47rem] 3xl:h-[59rem] "
          />
        </SwiperSlide>
        <SwiperSlide className="w-20 overflow-x-hidden">
          <ParallaxBanner
            layers={[{ image: slide2, speed: -20 }]}
            className="w-full max-sm:h-[47rem] 3xl:h-[59rem]"
          />
        </SwiperSlide>
      </Swiper>
      <div className="absolute z-20 flex justify-center items-center gap-2 flex-col">
        <h1 className="font-bold max-sm:text-4xl xl:text-5xl text-brand">
          {data.template_data.slider_t}
        </h1>
        <h1 className="max-sm:text-lg xl:text-lg w-3/4 text-center">
          {data.template_data.slider_d}
        </h1>
        <Link
          to="menu"
          className="transition-all duration-200 border border-brand bg-brand hover:bg-transparent text-white hover:text-brand py-2 px-8 rounded-3xl mt-5"
        >
          مشاهده منو
        </Link>
      </div>
    </section>
  );
};

export default LandingPageSlider;
