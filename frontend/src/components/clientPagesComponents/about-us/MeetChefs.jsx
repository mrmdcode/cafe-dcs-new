import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../../assets/images/clientImages/landingpage/favorite/bg-2.jpg";

const MeetChefs = () => {
  return (
    <section className="w-full max-sm:h-[16rem] md:h-[20rem] xl:h-[24rem] flex justify-center items-center">
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="h-full object-cover w-full"
      />
      <div className="flex flex-col gap-3 items-center absolute">
        <h1 className="max-sm:text-4xl xl:text-5xl text-brand">
          لورم ایپسوم
        </h1>
        <h1 className="max-sm:text-3xl xl:text-4xl border-y">لورم ایپسوم</h1>
      </div>
    </section>
  );
}

export default MeetChefs