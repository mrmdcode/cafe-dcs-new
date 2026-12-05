import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/2.jpg";
import { useEffect, useRef, useState } from "react";
import useIsVisible from "../../hooks/useIsVisible";
import { TbUsers } from "react-icons/tb";
import { HiOutlineWallet } from "react-icons/hi2";
import { TfiCup } from "react-icons/tfi";
import { IoIosStarOutline } from "react-icons/io";

const Statistics = () => {
  const ref = useRef();
  const isVisible = useIsVisible(ref);
  const numbersToBoost = [580, 73, 400, 9894];
  const [boostedNumbers, setBoostedNumbers] = useState(
    numbersToBoost.map(() => 0)
  );

  useEffect(() => {
    if (isVisible) {
      numbersToBoost.forEach((endValue, index) => {
        let start = 0;
        const duration = 4000;
        const startTime = new Date().getTime();

        const updateNumber = () => {
          const currentTime = new Date().getTime();
          const ellapsedTime = currentTime - startTime;
          if (ellapsedTime >= duration) {
            setBoostedNumbers((prevNumbers) => {
              const newNumbers = [...prevNumbers];
              newNumbers[index] = endValue;
              return newNumbers;
            });
          } else {
            const progress = ellapsedTime / duration;
            const nextNumber = Math.floor(progress * (endValue - start));
            setBoostedNumbers((prevNumbers) => {
              const newNumbers = [...prevNumbers];
              newNumbers[index] = nextNumber;
              return newNumbers;
            });
            requestAnimationFrame(updateNumber);
          }
        };

        requestAnimationFrame(updateNumber);
      });
    }
  }, [isVisible]);

  const itemsArray = [
    {
      id: 1,
      icon: IoIosStarOutline,
      number: boostedNumbers[0],
      title: "نقد های کاربران",
    },
    {
      id: 2,
      icon: TfiCup,
      number: boostedNumbers[1],
      title: "برنده جوایز",
    },
    {
      id: 3,
      icon: HiOutlineWallet,
      number: boostedNumbers[2],
      title: "پروژه های تکمیل شده",
    },
    {
      id: 4,
      icon: TbUsers,
      number: boostedNumbers[3],
      title: "مشتریان خوشحال",
    },
  ];

  return (
    <section ref={ref}>
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[50rem] max-sm3:h-[45rem] max-sm4:h-[30rem] sm:h-[27rem] md:h-[25rem] lg:h-[18rem] flex justify-center text-white items-center overflow-hidden"
      >
        <div className="bg-[#09b8bbc8] p-9 absolute w-full h-full flex flex-wrap max-sm:gap-4 xl:gap-10 items-center justify-center">
          {itemsArray.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 items-center justify-center max-sm:w-[10rem] sm:w-[12rem] md:w-[14rem] md2:w-[17rem] md3:w-[19rem] lg:w-[12rem]"
            >
              <item.icon className="min-h-[4rem] min-w-[4rem] max-w-[4rem] max-h-[4rem]" />
              <h3 className="text-xl">{item.number}</h3>
              <p className="text-lg">{item.title}</p>
            </div>
          ))}
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default Statistics;
