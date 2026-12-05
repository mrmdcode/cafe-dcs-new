import chefImage from "../../../assets/images/clientImages/about-us/chefs/1.webp";

const Chefs = () => {
  return (
    <section className="w-full max-sm:h-auto max-sm:pt-24 bg-[#18191B] p-6">
      <div className="w-full max-sm:gap-24 sm:gap-20 md2:gap-16 lg:gap-20 flex-wrap flex justify-center items-center h-full">
        <div className="w-80 h-80 flex flex-col items-center gap-4">
          <div className="w-full h-full bg-brand flex justify-center items-center rounded-[2.2rem] relative">
            <img
              className="absolute object-cover h-80 bottom-0 rounded-[2.2rem]"
              src={chefImage}
              alt="chef"
            />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-lg font-bold">علی محمدی</p>
            <p className="text-[#B6B3B1]">سر آشپز</p>
          </div>
        </div>
        <div className="w-80 h-80 flex flex-col items-center gap-4">
          <div className="w-full h-full bg-brand flex justify-center items-center rounded-[2.2rem] relative">
            <img
              className="absolute object-cover h-80 bottom-0 rounded-[2.2rem]"
              src={chefImage}
              alt="chef"
            />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-lg font-bold">علی محمدی</p>
            <p className="text-[#B6B3B1]">سر آشپز</p>
          </div>
        </div>
        <div className="w-80 h-80 flex flex-col items-center gap-4">
          <div className="w-full h-full bg-brand flex justify-center items-center rounded-[2.2rem] relative">
            <img
              className="absolute object-cover h-80 bottom-0 rounded-[2.2rem]"
              src={chefImage}
              alt="chef"
            />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-lg font-bold">علی محمدی</p>
            <p className="text-[#B6B3B1]">سر آشپز</p>
          </div>
        </div>
        <div className="w-80 h-80 flex flex-col items-center gap-4">
          <div className="w-full h-full bg-brand flex justify-center items-center rounded-[2.2rem] relative">
            <img
              className="absolute object-cover h-80 bottom-0 rounded-[2.2rem]"
              src={chefImage}
              alt="chef"
            />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-lg font-bold">علی محمدی</p>
            <p className="text-[#B6B3B1]">سر آشپز</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chefs;
