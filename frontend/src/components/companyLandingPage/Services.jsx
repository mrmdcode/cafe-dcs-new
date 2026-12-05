import { BsLaptop } from "react-icons/bs";
import { CiMobile3 } from "react-icons/ci";
import { FaRegSnowflake } from "react-icons/fa";
import { IoIosStarOutline } from "react-icons/io";

const Services = () => {
  const itemsAarray = [
    {
      id: 1,
      icon: IoIosStarOutline,
      title: "برندینگ",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 2,
      icon: FaRegSnowflake,
      title: "دیجیتال مارکتینگ",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },

    {
      id: 3,
      icon: CiMobile3,
      title: "توسعه اپلیکیشن",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 4,
      icon: BsLaptop,
      title: "طراحی وب",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
  ];
  return (
    <section id="services" className="p-2 bg-white">
      <div className="max-sm:py-8 max-sm:px-4 xl:py-14 flex flex-col gap-1 w-full justify-center items-center">
        <div className="max-sm:w-full md:w-3/4 flex flex-col gap-6  justify-center items-center">
          <h3 className="section-title-divider text-3xl before:bg-[#09B9BB] after:bg-white after:border-[#09B9BB]">
            خدمات ما
          </h3>
          <p className="text-[#656565] text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
        <div className="gap-2 w-full flex items-center justify-center flex-wrap">
          {itemsAarray.map((item) => (
            <div
              key={item.id}
              className="group max-sm:w-full sm2:w-[15rem] md2:w-[18rem] md3:w-[20rem] lg:w-[22rem] xl:w-[14rem] 2xl:w-[16rem] 3xl:w-[18rem] gap-3 flex flex-col justify-between items-center p-4"
            >
              <div className="group-hover:bg-[#09B9BB] group-hover:text-white text-[#09B9BB] transition-all duration-500 max-sm:p-4 md:p-5 rounded-full">
                <item.icon className="min-h-[3.5rem] min-w-[3.5rem] max-w-[3.5rem] max-h-[3.5rem]" />
              </div>
              <h4 className="mb-2 text-2xl relative before:absolute before:-bottom-3 before:w-0 flex justify-center group-hover:before:w-12 before:transition-all before:duration-300 before:h-[3px] before:rounded-sm before:bg-[#09B9BB]">
                {item.title}
              </h4>
              <p className="text-sm text-center text-[#656565]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
