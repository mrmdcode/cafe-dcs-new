import { Link } from "react-router-dom";

const Plans = () => {
  return (
    <section
      id="plans"
      className="w-full bg-white flex-col flex max-sm:gap-20 justify-center items-center py-10"
    >
      <div className="px-4 flex flex-col gap-6 max-sm:w-full 3xl:w-4/5 4xl:w-3/4 5xl:w-3/5 justify-center items-center">
        <div className="max-sm:w-full md:w-3/4 flex flex-col gap-6  justify-center items-center">
          <h3 className="section-title-divider text-3xl before:bg-[#09B9BB] after:bg-white after:border-[#09B9BB]">
            برنامه های نهایی ما
          </h3>
          <p className="text-[#656565] text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
      </div>
      <div className="w-full flex max-sm:flex-col xl:flex-row max-sm:gap-20 xl:gap-6 p-2 justify-center max-sm:items-center xl:items-end">
        <div className="max-sm:w-[18rem] sm:w-3/5 xl:w-[18rem] group shadow-xl rounded-md h-[30rem] flex flex-col items-center">
          <div className="w-full relative rounded-t-md h-[9.5rem] bg-[#eee] group-hover:bg-[#09B9BB] duration-300 transition-all flex justify-center items-center">
            <div className="absolute text-white flex flex-col justify-center items-center -top-14  w-28 h-28 rounded-full border-[5px] border-[#eee] bg-[#09b9bb]">
              <h3 className="text-2xl">۳۹</h3>
              <h3>ماهانه</h3>
            </div>
            <h3 className="text-2xl absolute bottom-4 group-hover:text-white duration-300 transition-all">
              ویژه
            </h3>
          </div>
          <div className="flex rounded-b-md flex-col gap-6 items-center justify-end pb-12 w-full h-full group-hover:bg-[#222534] group-hover:text-white duration-300 transition-all">
            <h4 className="text-lg">۱ دامنه</h4>
            <h4 className="text-lg">۱۰۰ گیگابایت فضای دیسک</h4>
            <h4 className="text-lg">پهنای باند نامحدود</h4>
            <h4 className="text-lg">گواهینامه SSL</h4>
            <h4 className="text-lg">پشتیبانی ۲۴ ساعته</h4>
            <Link className="bg-transaprent border-[#09B9BB] text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white font-bold">
              اکنون سفارش دهید
            </Link>
          </div>
        </div>
        <div className="max-sm:w-[18rem] max-sm2:w-[20rem] max-sm3:w-[22rem] sm:w-3/4 xl:w-[22rem] group shadow-xl rounded-md h-[33rem] flex flex-col items-center">
          <div className="w-full relative rounded-t-md h-[9.5rem] bg-[#09B9BB] duration-300 transition-all flex justify-center items-center">
            <div className="absolute text-white flex flex-col justify-center items-center -top-14 w-28 h-28 rounded-full border-[5px] border-[#eee] bg-[#09b9bb]">
              <h3 className="text-2xl">۳۹</h3>
              <h3>ماهانه</h3>
            </div>
            <h3 className="text-2xl absolute bottom-4 text-white duration-300 transition-all">
              کسب و کار
            </h3>
          </div>
          <div className="flex rounded-b-md flex-col gap-6 items-center justify-end pb-12 w-full h-full bg-[#222534] text-white duration-300 transition-all">
            <h4 className="text-lg">۱ دامنه</h4>
            <h4 className="text-lg">۱۰۰ گیگابایت فضای دیسک</h4>
            <h4 className="text-lg">پهنای باند نامحدود</h4>
            <h4 className="text-lg">گواهینامه SSL</h4>
            <h4 className="text-lg">پشتیبانی ۲۴ ساعته</h4>
            <Link className="bg-transaprent border-[#09B9BB] text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white font-bold">
              اکنون سفارش دهید
            </Link>
          </div>
        </div>
        <div className="max-sm:w-[18rem] sm:w-3/5 xl:w-[18rem] group shadow-xl rounded-md h-[30rem] flex flex-col items-center">
          <div className="w-full relative rounded-t-md h-[9.5rem] bg-[#eee] group-hover:bg-[#09B9BB] duration-300 transition-all flex justify-center items-center">
            <div className="absolute text-white flex flex-col justify-center items-center -top-14 w-28 h-28 rounded-full border-[5px] border-[#eee] bg-[#09b9bb]">
              <h3 className="text-2xl">۳۹</h3>
              <h3>ماهانه</h3>
            </div>
            <h3 className="text-2xl absolute bottom-4 group-hover:text-white duration-300 transition-all">
              شروع کننده
            </h3>
          </div>
          <div className="flex rounded-b-md flex-col gap-6 items-center justify-end pb-12 w-full h-full group-hover:bg-[#222534] group-hover:text-white duration-300 transition-all">
            <h4 className="text-lg">۱ دامنه</h4>
            <h4 className="text-lg">۱۰۰ گیگابایت فضای دیسک</h4>
            <h4 className="text-lg">پهنای باند نامحدود</h4>
            <h4 className="text-lg">گواهینامه SSL</h4>
            <h4 className="text-lg">پشتیبانی ۲۴ ساعته</h4>
            <Link className="bg-transaprent border-[#09B9BB] text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white font-bold">
              اکنون سفارش دهید
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
