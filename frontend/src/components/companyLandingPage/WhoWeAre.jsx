import { Link } from "react-router-dom";
import mockup from "../../assets/images/companyLandingpageImages/mockup.png";
import { FaRegStar } from "react-icons/fa6";

const WhoWeAre = () => {
  const itemsArray = [
    {
      id: 1,
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
    },
    {
      id: 2,
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
    },
    {
      id: 3,
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
    },
    {
      id: 4,
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
    },
  ];
  return (
    <section className="w-full max-sm:p-6 md3:p-8 xl:p-10 bg-white flex md3:gap-8 lg:gap-10 justify-center items-center">
      <img
        className="max-sm:hidden md3:block md3:h-[25rem] lg:h-[30rem] xl:h-[30rem] 2xl:h-[33rem]"
        src={mockup}
        alt="mockup"
      />
      <div className="max-sm:w-full md3:w-1/2 4xl:w-1/3 flex flex-col items-start gap-6">
        <div className="w-full flex flex-col gap-4">
          <h3 className="text-3xl relative before:absolute before:-bottom-4 mb-6 before:h-[3px] before:rounded-sm before:bg-[#09B9BB] before:w-[4.5rem]">
            ما کی هستیم
          </h3>
          <p className="text-[#656565]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
          </p>
        </div>
        <div className="w-full flex flex-col gap-4">
          <h3 className="text-3xl relative before:absolute before:-bottom-4 mb-6 before:h-[3px] before:rounded-sm before:bg-[#09B9BB] before:w-[4.5rem]">
            آنچه ما انجام می دهیم
          </h3>
          <div className="w-full flex flex-col gap-3">
            {itemsArray.map((item) => (
              <div
                key={item.id}
                className="w-full flex text-[#656565] items-center gap-4 group"
              >
                <FaRegStar className="group-hover:text-[#09B9BB] min-h-[1.2rem] min-w-[1.2rem] max-h-[1.2rem] max-w-[1.2rem] max transition-all" />
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
        <Link className="bg-white border-[#09B9BB] text-[#09B9BB] button-style text-sm hover:bg-[#09B9BB] hover:text-white hover:border-white font-bold">
          شروع کنید!
        </Link>
      </div>
    </section>
  );
};

export default WhoWeAre;
