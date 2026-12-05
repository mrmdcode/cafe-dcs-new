import { RiComputerLine } from "react-icons/ri";
import { BsBoxes } from "react-icons/bs";
import { IoCodeSlashOutline } from "react-icons/io5";
import { FaServer } from "react-icons/fa";
import { FaFighterJet } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";

const Features = () => {
  const itemsAarray = [
    {
      id: 1,
      icon: FaChartBar,
      title: "کنترل کیفیت",
      text: " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 2,
      icon: RiComputerLine,
      title: "طراحی UI",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },

    {
      id: 3,
      icon: BsBoxes,
      title: "طراحی UX",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 4,
      icon: IoCodeSlashOutline,
      title: "توسعه کد",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 5,
      icon: FaServer,
      title: "نگهداری سرور",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 6,
      icon: FaFighterJet,
      title: "پشتیبانی سئو",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
  ];

  return (
    <section className="p-2 bg-white">
      <div className="max-sm:py-8 max-sm:px-4 xl:py-14 flex flex-col gap-4 w-full justify-center items-center">
        <div className="max-sm:w-full md3:w-3/4 flex flex-col gap-6  justify-center items-center">
          <h3 className="section-title-divider text-3xl before:bg-[#09B9BB] after:bg-white after:border-[#09B9BB]">
            ویژگی های ما
          </h3>
          <p className="text-[#656565] text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
        <div className="gap-5 max-sm:w-full 5xl:w-[80%] flex items-center justify-center flex-wrap">
          {itemsAarray.map((item) => (
            <div
              key={item.id}
              className="group max-sm:w-full md3:w-[21rem] lg2:w-[23rem] lg:w-[24rem] xl:w-[24rem] 5xl:w-[25rem] gap-3 flex items-start p-6"
            >
              <div className="bg-[#09B9BB] group-hover:bg-[#333333] group-hover:text-white text-white transition-all duration-500 p-3.5 rounded-full">
                <item.icon className="min-h-[2rem] min-w-[2rem] max-w-[2rem] max-h-[2rem]" />
              </div>
              <div className="flex items-start flex-col">
                <h4 className="mb-2 text-2xl flex justify-center">
                  {item.title}
                </h4>
                <p className="text-[#656565]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
