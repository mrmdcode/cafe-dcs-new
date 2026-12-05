import { STORAGE_URL } from "../../../utils/api";
import { Modal } from "antd";
import { useEffect, useRef, useState } from "react";
import { FaRegImage } from "react-icons/fa";
import itemDefaultImage from "../../../assets/images/clientImages/menu/food-loading.png";
import { GiSandsOfTime } from "react-icons/gi";

const MenuSection = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabListRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuItemImage, setMenuItemImage] = useState(itemDefaultImage);
  const [menuItemDescription, setMenuItemDescription] = useState("");
  const [menuItemName, setMenuItemName] = useState("");
  const [menuItemRoastTime, setMenuItemRoastTime] = useState("");

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= window.innerHeight / 4 &&
      rect.bottom >= window.innerHeight / 4
    );
  };

  const handleScroll = () => {
    data.menus.forEach((menuCard, index) => {
      const element = document.getElementById(`section-${menuCard.id}`);
      if (element && isInViewport(element)) {
        setActiveTab(index);
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [data.menus]);

  useEffect(() => {
    const tabList = tabListRef.current;
    if (tabList) {
      const activeTabElement = tabList.children[activeTab];
      const scrollLeft =
        activeTabElement?.offsetLeft -
        tabList.clientWidth / 2 +
        activeTabElement?.clientWidth / 2;
      tabList.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    }
  }, [activeTab]);

  const tabClickHandler = (index, id) => {
    setActiveTab(index);
    const element = document.getElementById(`section-${id}`);
    window.scrollTo({
      top: element.offsetTop - -280,
      behavior: "smooth",
    });
  };

  const menuItemClickHandler = (image, name, roastTime, descripiton) => {
    setIsModalOpen(true);
    setMenuItemImage(image);
    setMenuItemDescription(descripiton);
    setMenuItemName(name);
    setMenuItemRoastTime(roastTime);
  };

  return (
    <>
      {data?.menus?.length > 0 ? (
        <section className="bg-[#141b1c] items-start flex gap-5 flex-col justify-center max-sm:py-8 max-sm:px-4 sm:px-4 sm:py-6 xl:p-10 relative ">
          <ul
            ref={tabListRef}
            className="flex gap-3 py-2 w-full overflow-x-auto sticky max-sm:top-[5.5rem] lg:top-[6rem] bg-[#141b1c]"
          >
            {data.menus.map((menuTab, index) => (
              <li
                className={`rounded-3xl cursor-pointer text-nowrap py-2 px-2 ${
                  index === activeTab && "active-tab"
                }`}
                onClick={() => tabClickHandler(index, menuTab.id)}
                key={menuTab.id}
              >
                {menuTab.name}
              </li>
            ))}
          </ul>
          <div className="w-full flex flex-col gap-6">
            {data.menus.map((menuCard) => (
              <div
                key={menuCard.id}
                className="h-auto  w-full p-5 border border-brand rounded-xl"
                id={`section-${menuCard.id}`}
              >
                <table className="min-w-full">
                  <thead>
                    <tr className="max-sm:text-lg xl:text-xl">
                      <th className="py-3 w-4/5 text-right text-2xl text-brand">
                        {menuCard.name}
                      </th>
                      <th className="max-sm:px-8 text-center">
                        قیمت <p className="text-sm font-thin">(تومان)</p>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuCard.menu_item.map((menuItem) => (
                      <tr
                        className="border-b border-b-[#00000045] cursor-pointer"
                        key={menuItem.id}
                        onClick={() =>
                          menuItemClickHandler(
                            menuItem?.image,
                            menuItem?.name,
                            menuItem?.rost_time,
                            menuItem?.description
                          )
                        }
                      >
                        <td className="max-sm:pl-[1rem] py-2 px-2">
                          <div className="flex items-center gap-2">
                            <p>{menuItem.name} </p>
                            <FaRegImage className="cursor-pointer" />
                          </div>
                          <p className="text-sm text-[#A4A4A4] max-sm:w-[8rem] max-sm2:w-[10rem] max-sm4:w-[13rem] sm:w-[16rem] md2:w-[20rem] truncate">
                            {menuItem.description}
                          </p>
                        </td>
                        <td className=" text-center max-sm:text-sm max-sm2:text-base py-2">
                          {menuItem.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <Modal
            open={isModalOpen}
            onCancel={handleCancel}
            className="flex  justify-center items-center item-image-modal"
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <img
                src={menuItemImage ? `${STORAGE_URL}${menuItemImage}` : itemDefaultImage}
                alt="item-image"
                className="h-60 w-60"
              />
              <div className="w-full rounded-lg flex justify-between items-center text-white p-2">
                <p className="max-sm:text-xs md:text-sm border-b-2 border-brand pb-1">
                  {menuItemName}
                </p>
                <div className="flex items-center gap-1 text-xs border-b-2 border-brand pb-1">
                  <GiSandsOfTime fill="var(--brand-color)" size={20} />
                  <p>
                    {menuItemRoastTime
                      ? `${menuItemRoastTime} دقیقه`
                      : "نامشخص"}
                  </p>
                </div>
              </div>
              <p className="text-[#A4A4A4] w-full">
                {menuItemDescription ? menuItemDescription : "بدون توضیحات"}
              </p>
            </div>
          </Modal>
        </section>
      ) : (
        <div className="bg-[#141b1c] p-8 h-80 flex justify-center items-center">
          <p className="text-center">
            منو برای نمایش وجود ندارد.
          </p>
        </div>
      )}
    </>
  );
};

export default MenuSection;
