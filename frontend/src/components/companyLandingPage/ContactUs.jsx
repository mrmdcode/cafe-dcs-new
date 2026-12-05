import { FaLocationDot } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Form, Input } from "antd";

const ContactUs = () => {
  return (
    <section
      id="contact-us"
      className="w-full bg-white flex-col flex max-sm:gap-20 justify-center items-center py-10"
    >
      <div className="px-4 flex flex-col gap-6 max-sm:w-full 3xl:w-4/5 4xl:w-3/4 5xl:w-3/5 justify-center items-center">
        <div className="max-sm:w-full md:w-3/4 flex flex-col gap-6  justify-center items-center">
          <h3 className="section-title-divider text-3xl before:bg-[#09B9BB] after:bg-white after:border-[#09B9BB]">
            تماس با ما
          </h3>
          <p className="text-[#656565] text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است
          </p>
        </div>
        <div className="relative max-sm:w-full md2:w-3/4 flex max-sm:flex-col max-sm:gap-8 md2:gap-0 md2:flex-row justify-between items-center p-4">
          <Link
            to="tel:+989389512885"
            className="flex flex-col gap-4 p-1 items-center justify-center"
          >
            <FaPhoneAlt className="min-h-[2.5rem] min-w-[2.5rem] max-w-[2.5rem] max-h-[2.5rem] text-[#09B9BB]" />
            <p className="phone-number">+989389512885</p>
          </Link>
          <Link
            to="mailto:info@company.com"
            className="w-40 max-sm:static md2:absolute m-auto left-0 right-0 flex flex-col gap-4 p-1 items-center justify-center"
          >
            <FaRegEnvelope className="min-h-[2.5rem] min-w-[2.5rem] max-w-[2.5rem] max-h-[2.5rem] text-[#09B9BB]" />
            <p>info@company.com</p>
          </Link>
          <Link className="flex flex-col gap-4 p-1 items-center justify-center">
            <FaLocationDot className="min-h-[2.5rem] min-w-[2.5rem] max-w-[2.5rem] max-h-[2.5rem] text-[#09B9BB]" />
            <div className="text-center">
              <p>ایران</p>
              <p>سبزوار</p>
            </div>
          </Link>
        </div>
        <Form
          className="w-full flex gap-4 items-center flex-col justify-center item-center *:font-['vazir']"
          layout="vertical"
          name="message_form"
        >
          <div className="name-email-con w-full flex max-sm:flex-col md2:flex-row gap-4 justify-center items-center">
            <Form.Item
              hasFeedback
              name="name"
              rules={[
                {
                  required: true,
                  message: "لطفا نام و نام خانوادگی را وارد کنید!",
                },
              ]}
            >
              <Input
                className="w-[18rem] max-sm2:w-[20rem] max-sm3:w-[22rem] sm:w-[24rem] md:w-[28rem] md2:w-[18rem] md3:w-[20rem] h-12"
                placeholder="نام و نام خانوادگی"
              />
            </Form.Item>
            <Form.Item
              hasFeedback
              name="email"
              rules={[
                {
                  required: true,
                  message: "لطفا ایمیل را وارد کنید!",
                },
                {
                  type: "email",
                  message: "ایمیل وارد شده معتبر نیست!",
                },
              ]}
            >
              <Input
                className="w-[18rem] max-sm2:w-[20rem] max-sm3:w-[22rem] sm:w-[24rem] md:w-[28rem] md2:w-[18rem] md3:w-[20rem] h-12"
                placeholder="ایمیل"
              />
            </Form.Item>
          </div>
          <Form.Item
            hasFeedback
            name="message"
            rules={[
              {
                required: true,
                message: "لطفا پیام را وارد کنید!",
              },
            ]}
          >
            <Input.TextArea
              className="max-sm:w-[18rem] max-sm2:w-[20rem] max-sm3:w-[22rem] sm:w-[24rem] md:w-[28rem] md2:w-[37rem] md3:w-[41.5rem]"
              placeholder="پیام"
            />
          </Form.Item>
          <button className="bg-white font-['vazir] border-[#09B9BB] text-[#09B9BB] button-style px-8 text-sm hover:bg-[#09B9BB] hover:text-white hover:border-white font-bold">
            ارسال پیام
          </button>
        </Form>
      </div>
    </section>
  );
};

export default ContactUs;
