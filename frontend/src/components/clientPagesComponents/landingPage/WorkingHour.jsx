import { STORAGE_URL } from "../../../utils/api";
import { ParallaxBanner } from "react-scroll-parallax";
import ScrollElement from "../ScrollElement";

const WorkingHour = ({ data }) => {
  return (
    <section className="w-full h-[22rem] flex justify-center items-center">
      <ParallaxBanner
        layers={[
          {
            image: `${STORAGE_URL}${data.template_data.s_5_i}`,
            speed: -20,
          },
        ]}
        className="h-full"
      />
      <ScrollElement styles="absolute" transition="translate-y-28">
        <div className="flex flex-col gap-10 items-center">
          <div className="flex flex-col gap-3 items-center">
            <h1 className="max-sm:text-4xl xl:text-5xl text-brand">
              ساعات کاری
            </h1>
            <h1 className="max-sm:text-3xl xl:text-4xl border-y">
              {data.template_data.name}
            </h1>
          </div>
          <div className="text-xl flex justify-center flex-col items-center">
            <p className="text-brand">هر روز</p>
            <p>{data.informationActivity}</p>
          </div>
        </div>
      </ScrollElement>
    </section>
  );
};

export default WorkingHour;
