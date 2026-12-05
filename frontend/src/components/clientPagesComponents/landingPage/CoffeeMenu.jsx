import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../../assets/images/clientImages/landingpage/cofee-menu/bg-3.jpg";
import { Link } from "react-router-dom";
import ScrollElement from "../ScrollElement";

const CoffeeMenu = ({ data }) => {
  console.log(data.menus[0].menu_item);
  return (
    <section className="bg-[#191919] w-full relative flex">
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="h-full sm:pr-6 md2:pr-10 3xl:pr-40 py-10 object-cover"
      >
        {data.menus.length > 0 && (
          <ScrollElement
            styles="right-0 z-10 max-sm:w-[20rem] max-sm2:w-[98%] max-sm4:w-[25rem] sm:w-[28rem] md:w-[30rem] lg:w-[30rem] p-5 bg-transparent"
            transition="translate-y-28"
          >
            <div className="flex flex-col items-start gap-6">
              <table className="min-w-full">
                <thead>
                  <tr className="max-sm:text-lg xl:text-xl">
                    <th className="py-3 w-4/5 text-right text-2xl text-brand">
                      {data?.menus[0]?.name}
                    </th>
                    <th className="max-sm:px-8 text-center">
                      قیمت <p className="text-sm font-thin">(تومان)</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.menus[0].menu_item.map((item) => (
                    <tr key={item.id}>
                      <td className="max-sm:pl-[1rem] py-2">
                        <p>{item.name}</p>
                        <p className="text-sm text-[#A4A4A4]">
                          {item.description}
                        </p>
                      </td>
                      <td className=" text-center max-sm:text-sm max-sm2:text-base py-2">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="w-full flex max-sm:justify-center sm:justify-start items-center">
                <Link
                  to="menu"
                  className="transition-all duration-200 border border-brand hover:bg-brand hover:text-white text-brand py-2 px-8 rounded-3xl"
                >
                  مشاهده منو کامل
                </Link>
              </div>
            </div>
          </ScrollElement>
        )}
      </ParallaxBanner>
    </section>
  );
};

export default CoffeeMenu;
