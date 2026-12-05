import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../../assets/images/clientImages/about-us/discovery/bg-7.jpg";
import { Link, useParams } from "react-router-dom";

const DiscoveryAboutUs = () => {
  const { username } = useParams();

  return (
    <section className="w-full h-[447px] flex justify-center items-center">
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="h-full object-cover w-full"
      />
      <div className="flex flex-col gap-3 items-center absolute">
      <h1 className="font-bold max-sm:text-4xl xl:text-5xl text-brand">
          لورم ایپسوم
        </h1>
        <h1 className="max-sm:text-lg xl:text-lg w-3/4 text-center">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
          استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
          ستون و سطرآنچنان که لازم است.
        </h1>
        <ol className="flex items-center justify-center mt-4">
          <li className=" hover:text-gray-400 transition-all duration-500">
            <Link to={`/${username}`} className="slashBefore pl-2">
              خانه
            </Link>
          </li>
          <li>درباره ما</li>
        </ol>
      </div>
    </section>
  );
};

export default DiscoveryAboutUs;
