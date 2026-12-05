import { Col, Flex, Form, Row, Select, Input, Button, InputNumber, Popover, DatePicker } from "antd";
import TextArea from "antd/lib/input/TextArea";
import { useState } from "react";
import MovieModal from "../modals/MovieModal";
import VerifyMobileModal from "../modals/VerifyMobileModal";
import forrestGump from "../../../assets/images/clientImages/booking-vip/covers/forrest-gump.jpg";
import { IoInformationCircleOutline } from "react-icons/io5";


const CinemaVipForm = () => {
  const [form] = Form.useForm();

  const [valueGuests, setValueGuests] = useState(1);
  const [OpenMovieModal, setOpenMovieModal] = useState(false);
  const [openVerifyModal, setOpenVerifyModal] = useState(false);


  form.setFieldsValue({ BookingVip: { manyGuests: valueGuests } });

  const [MovieName, setMovieName] = useState("یک فیلم انتخاب کنید");

  const onFinish = (values) => {
    console.log(values);
  };





  return (
    <Form layout="vertical" form={form} name="BookingVip" onFinish={onFinish} className="">
      <Row className="max-[1200px]:flex-col">
        <Col span={6} className="pl-16 max-[1200px]:w-full max-[1200px]:max-w-full  max-[1200px]:pl-0">
          <Form.Item name={["BookingVip", "place"]} label="سانس" className="optionsParent items-start ">
            <Select placeholder="لطفا یک سانس را انتخاب کنید" className="border-[0.3px]  border-brand border-solid h-12 w-full rounded-2xl text-sm overflow-hidden bg-transparent">
              <Select.Option value="شنبه سانس اول">شنبه سانس اول</Select.Option>
              <Select.Option value="شنبه سانس دوم">شنبه سانس دوم</Select.Option>
              <Select.Option value="یکشنبه سانس اول">یکشنبه سانس اول</Select.Option>
              <Select.Option value="یکشنبه سانس دوم">یکشنبه سانس دوم</Select.Option>
              <Select.Option value="دوشنبه سانس اول">دوشنبه سانس اول</Select.Option>
              <Select.Option value="دوشنبه سانس دوم">دوشنبه سانس دوم</Select.Option>
              <Select.Option value="سه شنبه سانس اول">سه شنبه سانس اول</Select.Option>
              <Select.Option value="سه شنبه سانس دوم">سه شنبه سانس دوم</Select.Option>
              <Select.Option value="چهار شنبه سانس اول">چهار شنبه سانس اول</Select.Option>
              <Select.Option value="چهار شنبه سانس دوم">چهار شنبه سانس دوم</Select.Option>
            </Select>
          </Form.Item>
        </Col>

        <Col span={6} className="pl-12 max-[1200px]:w-full max-[1200px]:max-w-full max-[1200px]:pl-0">
          <Form.Item name={["BookingVip", "manyGuests"]} label="تعداد مهمان" className="optionsParent  ">
            <Button
              onClick={() => {
                valueGuests < 10 && setValueGuests(valueGuests + 1);
              }}
              className="border-brand bg-brand text-white rounded-xl h-fit text-2xl"
            >
              +
            </Button>
            <InputNumber placeholder="مثال : ۳۰" min={1} max={10} value={valueGuests} className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-5  rounded-2xl text-sm bg-transparent" />
            <Button
              onClick={() => {
                valueGuests > 1 && setValueGuests(valueGuests - 1);
              }}
              className="border-brand bg-brand text-white h-fit  rounded-xl text-2xl"
            >
              -
            </Button>
          </Form.Item>
        </Col>

        <Col span={12} className=" max-[1200px]:pr-0 max-[1200px]:pb-8 max-[1200px]:w-full max-[1200px]:max-w-full flex justify-between items-center ">
          <Row className="border-brand border-[0.3px] w-full border-solid text-white py-2 px-3 items-center  rounded-2xl text-sm">
            <Col span={14} className="flex gap-2 relative items-center">
              <Popover title={MovieName} className="z-30 cursor-pointer">
                <div className="h-16 max-[450px]:h-fit max-w-16 rounded-xl shadow-xl overflow-hidden">
                  <img src={forrestGump} alt="" className="size-full " />
                </div>
              </Popover>

              <Flex vertical className="" justify="space-between" gap="25px" align="self-start">
                <h1 className={`whitespace-nowrap ${MovieName == "یک فیلم انتخاب کنید" ? "max-max-sm4:text-[8px]" : ""} `}>{MovieName}</h1>

                <Popover title="تمامی فیلم های این سینما کنترل شده و با تایید وزارت ارشاد می باشد ." className="z-30 cursor-pointer">
                  <IoInformationCircleOutline className="text-lg" />
                </Popover>
              </Flex>
            </Col>

            <Col span={10} className="pr-6">
              <Button
                onClick={() => {
                  setOpenMovieModal(true);
                }}
                className="border-brand bg-brand w-full text-white rounded-2xl max-[1200px]:w-full h-11 py-2 px-1 text-base max-[520px]:text-xs"
              >
                انتخاب فیلم
              </Button>
            </Col>
          </Row>

          <MovieModal setOpenMovieModal={setOpenMovieModal} openMovieModal={OpenMovieModal} setMovieName={setMovieName} />
        </Col>
      </Row>

      <Flex vertical>
        <Row className="items-baseline justify-between max-[520px]:flex-col ">
          <Col span={11} className=" max-[520px]:max-w-full max-[520px]:w-full">
            <Form.Item name={["BookingVip", "fName"]} label="جزئیات را وارد کنید" className="w-full">
              <Input placeholder="نام و نام خانوادگی" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
            </Form.Item>

            <Form.Item name={["BookingVip", "number"]} label="" className="w-full">
              <Input placeholder="شماره تلفن" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
            </Form.Item>
          </Col>

          <Col span={12} className=" max-[520px]:max-w-full max-[520px]:w-full">
            <Form.Item name={["BookingVip", "message"]} label="" className="w-full h-full">
              <TextArea showCount maxLength={150} placeholder="پیام یا انتقاد" className="h-36 w-full text-white border-[0.3px] overflow-hidden border-brand border-solid rounded-2xl text-sm bg-transparent relative" />
            </Form.Item>
          </Col>
        </Row>
      </Flex>

      <Form.Item dir="rtl">
        <Button
          className="border-brand bg-brand text-white rounded-2xl h-fit py-2 px-12 text-xl"
          onClick={() => {
            setOpenVerifyModal(true);
          }}
          htmlType="submit"
        >
          رزرو
        </Button>
      </Form.Item>
      <VerifyMobileModal openVerifyModal={openVerifyModal} setOpenVerifyModal={setOpenVerifyModal} />
    </Form>
  );
};

export default CinemaVipForm;
