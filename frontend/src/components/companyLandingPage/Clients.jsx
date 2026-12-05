import { ParallaxBanner } from "react-scroll-parallax";
import bg from "../../assets/images/companyLandingpageImages/bg/7.jpg";
import client_logo from "../../assets/images/companyLandingpageImages/clients/1.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination , Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Clients = () => {
  const clientsArray = [
    {
      id: 1,
      logo: client_logo,
      name: "شرکت آسیاتک",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
    {
      id: 2,
      logo: client_logo,
      name: "شرکت آسیاتک",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است",
    },
  ];
  return (
    <section>
      <ParallaxBanner
        layers={[{ image: bg, speed: -20 }]}
        className="w-full max-sm:h-[22rem] flex justify-center text-white items-center overflow-hidden"
      >
        <div className="absolute bg-[#000000d3] p-6 w-full h-full flex justify-center items-center">
          <Swiper
            className="mySwiper max-w-[45rem] h-full"
            pagination={{
              clickable: true,
            }}
            loop={true}
            modules={[Pagination , Autoplay]}
            autoplay={{
              delay: 3000,
              pauseOnMouseEnter: true,
            }}
          >
            {clientsArray.map((client) => (
              <SwiperSlide
                key={client.id}
                className="flex cursor-grab justify-center gap-4 items-center p-4 flex-col"
              >
                <img
                  className="h-24 rounded-full object-cover"
                  src={client.logo}
                  alt="client"
                />
                <p className="text-[#ccc]">{client.name}</p>
                <p className="text-center">{client.text}</p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </ParallaxBanner>
    </section>
  );
};

export default Clients;
