import { Col, Flex, Row, Select } from "antd";
import { useState } from "react";
// import moment from "moment";
import CinemaVipForm from "./cinemaVipFrom";
import CustomVipForm from "./customVipFrom";
import DisablePage from "./disablePage";

const FrmReservtionVip = () => {
  const [formType, setFormType] = useState("custom");
  const [status, setStatus] = useState(false);

  return status ? (
    <Flex className="w-full bg-[#18191b] py-16 ">
      <Row className="mx-auto h-full justify-center max-[1200px]:justify-start max-[1200px]:flex-col max-[1200px]:items-center">
        {status && (
          <Col span={6} className="px-6 max-[1200px]:w-full max-[1200px]:max-w-full">
            <h1 className="text-3xl mb-2 text-brand">همین الان رزرو کن!</h1>
            <h1 className=" font-light">کافی است تاریخ، زمان و اندازه مهمانی مورد نظر خود را انتخاب کنید و بقیه را به ما بسپارید. آماده شوید تا در طعم های بدیع، خدمات بی عیب و نقص و لحظات فراموش نشدنی در سفری آشپزی که شبیه هیچ چیز دیگری نیستید، لذت ببرید.</h1>
            <Select
              placeholder=""
              value={formType}
              onChange={(e) => {
                setFormType(e);
              }}
              className="border-[0.3px] my-4 mt-[3.4rem] border-brand border-solid h-11 w-full rounded-2xl text-sm overflow-hidden bg-transparent"
            >
              <Select.Option value="custom">رزرو اختصاصی</Select.Option>
              <Select.Option value="cinema">رزرو سانس سینما</Select.Option>
            </Select>
          </Col>
        )}

        <Col span={16} className="px-6 max-[1200px]:w-full max-[1200px]:max-w-full">
          {formType === "cinema" && <CinemaVipForm />}
          {formType === "custom" && <CustomVipForm />}
        </Col>
      </Row>
    </Flex>
  ) : (
    <DisablePage />
  );
};

export default FrmReservtionVip;
