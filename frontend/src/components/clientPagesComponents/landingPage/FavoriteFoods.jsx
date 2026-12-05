import { STORAGE_URL } from "../../../utils/api";
import { ParallaxBanner } from "react-scroll-parallax";
import ScrollElement from "../ScrollElement";

const FavoriteFoods = ({ data }) => {
  return (
    <section className="w-full flex justify-center items-center max-sm:h-[16rem] md:h-[20rem] xl:h-[24rem]">
      <ParallaxBanner layers={[{ image: `${STORAGE_URL}${data.template_data.s_3_i}`, speed: -20 }]} className="h-full" />{" "}
      <ScrollElement styles="absolute" transition="translate-y-28">
        <div className="flex flex-col gap-3 items-center">
          <h1 className="max-sm:text-4xl xl:text-5xl text-brand">
            {data.template_data.sec_4_t}
          </h1>
          <h1 className="max-sm:text-3xl xl:text-4xl border-y">
            {data.template_data.sec_4_m}
          </h1>
        </div>
      </ScrollElement>
    </section>
  );
};

export default FavoriteFoods;
