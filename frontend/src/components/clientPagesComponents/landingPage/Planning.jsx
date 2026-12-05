import { GiCoffeeCup } from "react-icons/gi";
import { IoFastFoodOutline } from "react-icons/io5";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import ScrollElement from "../ScrollElement";

const Planning = ({ data }) => {
  return (
    <section className="w-full bg-[#182123] flex flex-wrap py-14 px-4 justify-center items-center">
      <ScrollElement transition="translate-y-44">
        <div className="text-brand 2xl:w-[23rem] p-2 items-center gap-4 justify-center flex flex-col max-sm:border-none 2xl:border-l-[1px] border-l-[#454D50]">
          <GiCoffeeCup size={80} />
          <div className="w-full flex flex-col h-40 p-2 justify-between items-center gap-3 text-center">
            <h2 className="text-2xl text-white font-semibold">
              {data.template_data.sec_2_p_1_t}
            </h2>
            <p className="text-[#808384] text-sm">
              {data.template_data.sec_2_p_1_d}
            </p>
            <Link className="transition-all duration-200 border border-brand hover:bg-brand hover:text-white text-brand py-2 px-12 rounded-3xl">
              مشاهده بیشتر
            </Link>
          </div>
        </div>
      </ScrollElement>
      <ScrollElement transition="translate-y-44">
        <div className=" 2xl:w-[23rem] p-2 items-center gap-4 justify-center flex flex-col max-sm:border-none 2xl:border-l-[1px] border-l-[#454D50] text-brand">
          <IoFastFoodOutline size={80} />
          <div className="w-full flex flex-col h-40 p-2 justify-between items-center gap-3 text-center">
            <h2 className="text-2xl text-white font-semibold">
              {data.template_data.sec_2_p_2_t}
            </h2>
            <p className="text-[#808384] text-sm">
              {data.template_data.sec_2_p_2_d}
            </p>
            <Link className="transition-all duration-200 border border-brand hover:bg-brand hover:text-white text-brand py-2 px-12 rounded-3xl">
              مشاهده بیشتر
            </Link>
          </div>
        </div>
      </ScrollElement>
      <ScrollElement transition="translate-y-44">
        <div className="text-brand 2xl:w-[23rem] p-2 items-center gap-4 justify-center flex flex-col max-sm:border-none 2xl:border-l-[1px] border-l-[#454D50]">
          <LiaBirthdayCakeSolid size={80} />
          <div className="w-full flex flex-col h-40 p-2 justify-between items-center gap-3 text-center">
            <h2 className="text-2xl text-white font-semibold">
              {data.template_data.sec_2_p_3_t}
            </h2>
            <p className="text-[#808384] text-sm">
              {data.template_data.sec_2_p_3_d}
            </p>
            <Link className="transition-all duration-200 border border-brand hover:bg-brand hover:text-white text-brand py-2 px-12 rounded-3xl">
              مشاهده بیشتر
            </Link>
          </div>
        </div>
      </ScrollElement>
    </section>
  );
};

export default Planning;
