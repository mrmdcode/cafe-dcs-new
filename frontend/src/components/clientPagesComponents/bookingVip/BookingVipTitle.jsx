import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../../assets/images/clientImages/landingpage/working-hour/bg-6.jpg";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

const BookingVipTitle = ({ data }) => {
  const { username } = useParams();

  const [status, setStatus] = useState(false);

  return (
    status && (
      <section className="w-full flex justify-center items-center h-[447px]">
        <ParallaxBanner
          layers={[{ image: bg, speed: -20 }]}
          id="setInset"
          className="h-full"
        />
        <div className="flex flex-col gap-3 items-center absolute mt-20">
          <h1 className="font-bold max-sm:text-4xl xl:text-5xl text-brand">
            {data.template_data.slider_t}
          </h1>
          <h1 className="max-sm:text-lg xl:text-lg w-3/4 text-center">
            {data.template_data.slider_d}
          </h1>
          <ol className="flex items-center justify-center mt-4">
            <li className="hover:text-gray-400 transition-all duration-500">
              <Link to={`/${username}`} className="slashBefore pl-2">
                خانه
              </Link>
            </li>
            <li>رزرو VIP</li>
          </ol>
        </div>
      </section>

    )
  );
};

export default BookingVipTitle;
