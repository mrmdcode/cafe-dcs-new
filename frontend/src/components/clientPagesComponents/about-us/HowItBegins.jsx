import { useEffect, useState } from "react";
import image1 from "../../../assets/images/clientImages/about-us/how-it-begins/1.jpg";
import image2 from "../../../assets/images/clientImages/about-us/how-it-begins/2.jpg";

const HowItBegins = () => {
  const [feedbackNumber, setFeedBackNumber] = useState(0);
  const [turnoverNumber, setTurnoverNumber] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (feedbackNumber < 100) {
        setFeedBackNumber((prevNumber) => prevNumber + 1);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [feedbackNumber]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (turnoverNumber < 50) {
        setTurnoverNumber((prevNumber) => prevNumber + 1);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [turnoverNumber]);

  return (
    <section className="w-full flex">
      <div className="w-full bg-[#18191B] flex justify-center items-center py-8">
        <div className="max-sm:w-full 4xl:w-3/4 max-sm:p-4 md:p-11 md2:p-16 xl:p-11 flex max-sm:flex-col lg:flex-row items-center gap-5">
          <div className="max-sm:w-full 2xl:w-1/2 p-2 flex flex-col gap-4">
            <h1 className="text-3xl font-bold">چجوری شروع شد ؟</h1>
            <p>
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
              نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.
            </p>
            <p className="text-gray-400">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
              نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
              کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان
              جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای
              طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان
              فارسی ایجاد کرد، در این صورت می توان امید .
            </p>
            <p className="text-gray-400">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است.
            </p>
          </div>
          <div className="flex max-sm:flex-col sm:flex-row max-sm:w-full xl:w-1/2 max-sm:gap-6 sm:gap-3 md:gap-5">
            <div className="flex justify-center items-center flex-col max-sm:gap-6 sm:gap-3 md:gap-5 max-sm:w-full xl:w-[18rem]">
              <div className="w-full flex justify-center items-center">
              <img
                  className="max-sm:w-[18rem] max-sm2:w-[19rem] sm:w-full object-cover max-sm:h-[25rem] lg:h-[28rem] rounded-[1.25rem]"
                  src={image1}
                  alt="image-1"
                />
              </div>
              <div className="max-sm:w-[18rem] max-sm2:w-[19rem] sm:w-full max-sm:p-4 xl:p-8 bg-[#182123] rounded-[1.25rem] flex flex-col justify-center items-center gap-1">
                <h2 className="max-sm:text-4xl xl:text-5xl text-brand font-bold">
                  +{feedbackNumber}
                </h2>
                <p className="text-sm">بازخورد مثبت</p>
              </div>
            </div>
            <div className="flex justify-center items-center flex-col max-sm:gap-6 sm:gap-3 md:gap-5 max-sm:w-full xl:w-[18rem]">
              <div className="max-sm:w-[18rem] max-sm2:w-[19rem] sm:w-full max-sm:p-4 xl:p-8 bg-[#182123] rounded-[1.25rem] flex flex-col justify-center items-center gap-1">
                <h2 className="max-sm:text-4xl xl:text-5xl text-brand font-bold">
                  {turnoverNumber}%
                </h2>
                <p className="text-sm">گردش مالی</p>
              </div>
              <div className="w-full flex justify-center items-center">
                <img
                  className="max-sm:w-[18rem] max-sm2:w-[19rem] sm:w-full object-cover max-sm:h-[25rem] lg:h-[28rem] rounded-[1.25rem]"
                  src={image2}
                  alt="image-2"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItBegins;
