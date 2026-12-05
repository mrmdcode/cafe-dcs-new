import { STORAGE_URL } from "../../../utils/api";
import { ParallaxBanner } from "react-scroll-parallax";
import ScrollElement from "../ScrollElement";

const CustomerReview = ({ data }) => {
  return (
    <section className="w-full h-96 bg-[#182123] flex">
      <ScrollElement
        styles="h-full  max-sm:w-full max-sm:py-9 max-sm:px-6 sm:px-12 md:px-24 lg:px-14 lg:w-1/2 "
        transition="translate-y-28"
      >
        <div className="w-full h-full flex justify-center items-center flex-col gap-4">
          <div className="flex flex-col justify-center items-center gap-2">
            <h1 className="max-sm:text-4xl text-5xl text-brand">
              {data.template_data.sec_5_t}
            </h1>
            <h1 className="max-sm:text-3xl text-4xl border-y">
              {data.template_data.sec_5_m}
            </h1>
          </div>
          <p>{data.template_data.sec_5_d}</p>
        </div>
      </ScrollElement>
      <div className="w-1/2 h-96 max-sm:hidden lg:block">
        <ParallaxBanner
          layers={[
            {
              image: `${STORAGE_URL}${data.template_data.s_4_i}`,
              speed: -20,
            },
          ]}
          className="h-full"
        />
      </div>
    </section>
  );
};

export default CustomerReview;
