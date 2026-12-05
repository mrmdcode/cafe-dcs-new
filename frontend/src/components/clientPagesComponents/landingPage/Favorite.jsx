import { STORAGE_URL } from "../../../utils/api";
import { ParallaxBanner } from "react-scroll-parallax";
import ScrollElement from "../ScrollElement";

const Favorite = ({ data }) => {
  return (
    <section className="w-full max-sm:h-[16rem] md:h-[20rem] xl:h-[24rem] flex justify-center items-center">
      <ParallaxBanner
        layers={[
          {
            image: `${STORAGE_URL}${data.template_data.s_2_i}`,
            speed: -20,
          },
        ]}
        className="h-full object-cover w-full"
      />
      <ScrollElement styles="absolute" transition="translate-y-28">
        <div className="flex flex-col gap-3 items-center">
          <h1 className="max-sm:text-4xl xl:text-5xl text-brand">
            {data.template_data.sec_3_t}
          </h1>
          <h1 className="max-sm:text-3xl xl:text-4xl border-y">
            {data.template_data.sec_3_m}
          </h1>
        </div>
      </ScrollElement>
    </section>
  );
};

export default Favorite;
