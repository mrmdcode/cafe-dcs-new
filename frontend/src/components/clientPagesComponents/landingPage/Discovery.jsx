import { STORAGE_URL } from "../../../utils/api";
import ScrollElement from "../ScrollElement";

const Discovery = ({ data }) => {
  return (
    <section className="w-full bg-[#18191B] max-sm:p-12 max-sm:px-6 xl:p-16 flex justify-center max-sm:gap-8 items-center flex-wrap">
      <ScrollElement
        styles="max-sm:w-full md:w-3/4 lg:w-1/3"
        transition="translate-y-28"
      >
        <div className="max-sm:order-1 flex flex-col items-center justify-center max-sm:gap-4 xl:gap-6 w-full">
          <div className="flex flex-col items-center">
            <h1 className="max-sm:text-3xl md:text-4xl text-brand">
              {data.template_data.sec_1_t}
            </h1>
            <h1 className="max-sm:text-2xl md:text-3xl border-y">
              {data.template_data.sec_1_m}
            </h1>
          </div>
          <p>{data.template_data.sec_1_d}</p>
        </div>
      </ScrollElement>
      <img
        className="max-sm:order-3 md:h-72 rounded-[1.25rem] max-sm:h-42 object-cover xl:h-96"
        src={`${STORAGE_URL}${data.template_data.s_1_i}`}
        alt="bg"
      />
    </section>
  );
};

export default Discovery;
