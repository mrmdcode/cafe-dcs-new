import { Col, Flex, Form, Row, Select, Input, Button, InputNumber, Popover, DatePicker } from "antd";
import TextArea from "antd/lib/input/TextArea";
import { useState } from "react";
import VerifyMobileModal from "../modals/VerifyMobileModal";

const CustomVipForm = () => {
  const [form] = Form.useForm();

  const [valueGuests, setValueGuests] = useState(1);
  const [openVerifyModal, setOpenVerifyModal] = useState(false);

  form.setFieldsValue({ BookingVip: { manyGuests: valueGuests } });

  const onFinish = (values) => {
    console.log(values);
  };

  return (
    <Form layout="vertical" form={form} name="BookingVipCustom" onFinish={onFinish} className="">
      <Row className="items-baseline justify-between max-[520px]:flex-col ">
        <Col span={11} className=" max-[520px]:max-w-full max-[520px]:w-full">
            <Row className="max-[1200px]:flex-col">
              <Col span={12} className="pl-8 max-[1200px]:w-full max-[1200px]:max-w-full  max-[1200px]:pl-0">
                <Form.Item name={["BookingVipCustom", "place"]} label="سانس" className="optionsParent items-start ">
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

              <Col span={12} className="pl-4 max-[1200px]:w-full max-[1200px]:max-w-full max-[1200px]:pl-0">
                <Form.Item name={["BookingVipCustom", "manyGuests"]} label="تعداد مهمان" className="optionsParent  ">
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
            </Row>

            
              <Form.Item name={["BookingVipCustom", "fName"]} label="جزئیات را وارد کنید" className="w-full mt-2">
                <Input placeholder="نام و نام خانوادگی" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
              </Form.Item>

              <Form.Item name={["BookingVipCustom", "number"]} label="" className="w-full">
                <Input placeholder="شماره تلفن" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
              </Form.Item>

            
        </Col>

        <Col span={12} className=" max-[520px]:max-w-full max-[520px]:w-full">
          <Form.Item name={["BookingVipCustom", "message"]} label="" className="w-full h-full">
            <TextArea showCount maxLength={150} placeholder="پیام یا انتقاد" className="h-64 w-full text-white border-[0.3px] overflow-hidden border-brand border-solid rounded-2xl text-sm bg-transparent relative" />
          </Form.Item>
        </Col>
      </Row>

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

export default CustomVipForm;
