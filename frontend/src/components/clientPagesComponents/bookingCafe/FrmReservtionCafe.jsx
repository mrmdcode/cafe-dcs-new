import { Col, Flex, Form, Row, Select, Input, Button, InputNumber, TimePicker, ConfigProvider, message } from "antd";
import VerifyMobileModal from "../modals/VerifyMobileModal";
import fa_IR from "antd/lib/locale/fa_IR";
import TextArea from "antd/lib/input/TextArea";
import { DatePicker as DatePickerJalali, JalaliLocaleListener } from "antd-jalali";
import moment from "moment-jalaali";
import { useEffect, useState } from "react";
import useCalculateDisableTime from "../../../hooks/useCalculateTime";
import { httpRequests } from "../../../utils/api";

const FrmReservtionCafe = ({ data, params }) => {
  const [dis, setDis] = useState([]);
  const [starts, setStarts] = useState([]);
  const [selectedHourIn, setSelectedHourIn] = useState();
  const [selectedMinIn, setSelectedMinIn] = useState();
  const [timeInValidate, setTimeInValidate] = useState();
  const [openVerifyModal, setOpenVerifyModal] = useState(false);
  const [idTable, setIdTable] = useState();
  const [valueGuests, setValueGuests] = useState(1);
  const [datePicker, setDatePicker] = useState("");
  const [datePickerEn, setDatePickerEn] = useState("");
  const [status, setStatus] = useState({ datePicker: true, timeIn: true, timeOut: true });

  const [form] = Form.useForm();
  form.setFieldsValue({ BookingCafe: { manyGuests: valueGuests } });
  useEffect(() => {
    form.setFieldsValue({ BookingCafe: { selectDate: datePickerEn } });
  }, [datePicker, form]);

  const { calculateValidTimes } = useCalculateDisableTime();

  const selectedTable = async (value) => {
    setIdTable(value);

    setStatus({ datePicker: false, timeIn: true, timeOut: true });
  };

  const selectedDate = async (date) => {
    const dateGetedEn = date.$y + "-" + (date.$M + 1) + "-" + date.$d.getDate();
    const dateGetedFa = date.$jy + "/" + (date.$jM + 1) + "/" + date.$jD;
    const formattedDate = moment(dateGetedFa).format("YYYY/MM/DD");
    setDatePicker(formattedDate);
    setDatePickerEn(dateGetedEn);

    const options = {
      method: "GET",
      url: `${params}/tables/${idTable}/${dateGetedEn}`,
    };
    const tables = await httpRequests.request(options);

    const disabledTimes = await tables?.data?.dis_times;

    setStarts([...disabledTimes]);

    disabledTimes.map((item) => {
      setDis(calculateValidTimes(item["start"], item["end"]));
    });

    setStatus({ datePicker: false, timeIn: false, timeOut: true });
  };

  const disabledInTime = (now, type) => {
    const disabledHours = () => {
      const hoursBetween = starts.map((item) => {
        let between = [];
        const startHour = parseInt(item.start.split(":")[0]);
        const endHour = parseInt(item.end.split(":")[0]);

        if (startHour !== endHour) {
          const calc = endHour - startHour - 1;
          for (let i = 1; i <= calc; i++) {
            between.push(startHour + i);
          }
        } else {
          between.push(-1);
        }

        return between;
      });

      const result = [];

      hoursBetween.forEach((hour) => {
        hour.forEach((item) => result.push(item));
      });

      return result;
    };

    const disabledMinutes = (selectedHour) => {
      setSelectedHourIn(selectedHour);
      let count = [];
      if (selectedHour === -1) {
        for (let i = 0; i < 60; i++) {
          count.push(i);
        }
        return count;
      } else {
        count = dis.min?.filter((time) => time.startsWith(String(selectedHour).length === 1 ? "0" : "" + selectedHour))?.map((item) => +item.split(":")[1]);
        return count;
      }
    };

    const disabledSeconds = (selectedHour, selectedMinute) => {
      setSelectedMinIn(selectedMinute);
      return [];
    };

    return {
      disabledHours,
      disabledMinutes,
      disabledSeconds,
    };
  };

  const disabledOutTime = (now, type) => {
    const disabledHours = () => {
      const result = [];

      const hoursBetween = starts.map((item) => {
        let between = [];
        const startHour = parseInt(item.start.split(":")[0]);
        const endHour = parseInt(item.end.split(":")[0]);

        if (startHour !== endHour) {
          const calc = endHour - startHour - 1;
          for (let i = 1; i <= calc; i++) {
            between.push(startHour + i);
          }
        } else {
          between.push(-1);
        }

        return between;
      });

      hoursBetween.forEach((hour) => {
        hour.forEach((item) => result.push(item));
      });

      for (let i = 0; i < selectedHourIn; i++) {
        result.push(i);
      }

      return result;
    };

    const disabledMinutes = (selectedHour) => {
      let count = [];
      if (selectedHour === -1) {
        for (let i = 0; i < 60; i++) {
          count.push(i);
        }
        return count;
      } else if (selectedHour === selectedHourIn) {
        for (let i = 0; i < selectedMinIn; i++) {
          count.push(i);
        }
        return count;
      } else {
        count = dis.min?.filter((time) => time.startsWith(String(selectedHour).length === 1 ? "0" : "" + selectedHour))?.map((item) => +item.split(":")[1]);
        return count;
      }
    };

    return {
      disabledHours,
      disabledMinutes,
    };
  };

  const selectedTime = (value) => {
    setTimeInValidate(value.$H + ":" + value.$m + ":" + value.$s);
    setStatus({ datePicker: false, timeIn: false, timeOut: false });
  };

  const onFinish = async (values) => {
    const timeInSer = values.BookingCafe.selectTimeIn;
    const timeOutSer = values.BookingCafe.selectTimeOut;

    const start = timeInSer.$H + ":" + timeInSer.$m + ":" + timeInSer.$s;
    const end = timeOutSer.$H + ":" + timeOutSer.$m + ":" + timeOutSer.$s;

    const datas = {
      customer_phone: values.BookingCafe.number,
      customer_name: values.BookingCafe.fName,
      count: values.BookingCafe.manyGuests,
      date: values.BookingCafe.selectDate,
      start: start,
      end: end,
      message: values.BookingCafe.message,
    };

    console.log(datas);

    const options = {
      method: "POST",
      url: `${params}/tables/${idTable}`,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: JSON.stringify(datas),
    };

    const res = await httpRequests.request(options);

    console.log(res);

    setOpenVerifyModal(true);
  };

  return (
    
    <Flex className="w-full bg-[#18191b] py-24 ">
      <Row className="mx-auto justify-center max-[1200px]:justify-start max-[1200px]:flex-col max-[1200px]:items-center">
        <Col span={6} className="px-6 max-[1200px]:w-full max-[1200px]:max-w-full">
          <h1 className="text-3xl mb-2 text-brand">همین الان رزرو کن!</h1>
          <h1 className=" font-light">کافی است تاریخ، زمان و اندازه مهمانی مورد نظر خود را انتخاب کنید و بقیه را به ما بسپارید. آماده شوید تا در طعم های بدیع، خدمات بی عیب و نقص و لحظات فراموش نشدنی در سفری آشپزی که شبیه هیچ چیز دیگری نیستید، لذت ببرید.</h1>
        </Col>

        <Col span={16} className="px-6 max-[1200px]:w-full max-[1200px]:max-w-full">
          <Form layout="vertical" form={form} name="BookingCafe" onFinish={onFinish} className="">
            <Row className="max-[1200px]:flex-col">
              <Col span={6} className="pl-12 max-[1200px]:w-full max-[1200px]:max-w-full  max-[1200px]:pl-0">
                <Form.Item
                  name={["BookingCafe", "table"]}
                  label="میز"
                  required
                  rules={[
                    {
                      required: true,
                      message: "لطفا میز را انتخاب کنید!",
                    },
                  ]}
                  className="optionsParent items-start "
                >
                  <Select placeholder="لطفا یک میز را انتخاب کنید" onChange={selectedTable} className="border-[0.3px]  border-brand border-solid h-12 w-full rounded-2xl text-sm overflow-hidden bg-transparent">
                    {data?.tables?.map((table) => (
                      <Select.Option key={table.id} value={table.id}>
                        {table.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col span={6} className=" pl-12 max-[1200px]:w-full max-[1200px]:max-w-full max-[1200px]:pl-0">
                <Form.Item
                  name={["BookingCafe", "selectDate"]}
                  label="تاریخ"
                  required
                  rules={[
                    {
                      required: true,
                      message: "لطفا تاریخ را انتخاب کنید!",
                    },
                  ]}
                  className=""
                >
                  <ConfigProvider locale={fa_IR} direction="rtl">
                    <JalaliLocaleListener />

                    <DatePickerJalali onChange={selectedDate} format={datePicker} Value={datePicker} disabled={status.datePicker} placeholder="تاریخ را انتخاب کنید" className="border-[0.3px] border-brand border-solid h-12 w-full rounded-2xl text-sm overflow-hidden bg-transparent" />
                  </ConfigProvider>
                </Form.Item>
              </Col>

              <Col span={6} className="flex max-[1200px]:w-full max-[1200px]:max-w-full items-center gap-2 ">
                <ConfigProvider locale={fa_IR}>
                  <Form.Item
                    name={["BookingCafe", "selectTimeIn"]}
                    required
                    rules={[
                      {
                        required: true,
                        message: "زمان وارد نشد!",
                      },
                    ]}
                    label="زمان"
                    id="customLable"
                    className=" items-start w-1/2"
                  >
                    <TimePicker placeholder="زمان ورود" onChange={selectedTime} disabledTime={(now) => disabledInTime(now, "start")} disabled={status.timeIn} format={"HH:mm:00"} className="border-[0.3px]  border-brand border-solid h-12 w-full rounded-2xl text-sm overflow-hidden bg-transparent white" />
                  </Form.Item>
                </ConfigProvider>

                <ConfigProvider locale={fa_IR}>
                  <Form.Item
                    name={["BookingCafe", "selectTimeOut"]}
                    label=" "
                    rules={[
                      {
                        validator: async (_, value) => {
                          const timeOutValidate = value.$H + ":" + value.$m + ":" + value.$s;
                          let lengthTime = calculateValidTimes(timeInValidate, timeOutValidate);

                          if (lengthTime.min.length >= 82) {
                            message.error({
                              type: "error",
                              content: "هر میز بیشتر از 1 ساعت و 20 دقیقه قابل رزرو نیست !",
                              duration: 3,
                            });
                            throw new Error("");
                          }
                        },
                      },
                    ]}
                    required
                    className="optionsParent items-start w-1/2"
                  >
                    <TimePicker placeholder="زمان خروج" disabled={status.timeOut} disabledTime={(now) => disabledOutTime(now, "end")} format={"HH:mm:00"} className="border-[0.3px]  border-brand border-solid h-12 w-full rounded-2xl text-sm overflow-hidden bg-transparent white" />
                  </Form.Item>
                </ConfigProvider>
              </Col>

              <Col span={6} className="pr-12 max-[1200px]:w-full max-[1200px]:max-w-full max-[1200px]:pr-0">
                <Form.Item required name={["BookingCafe", "manyGuests"]} label="تعداد مهمان" className="optionsParent items-start ">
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
                    className="border-brand bg-brand text-white rounded-xl h-fit text-2xl"
                  >
                    -
                  </Button>
                </Form.Item>
              </Col>
            </Row>

            <Flex vertical>
              <Row className="items-baseline justify-between max-[520px]:flex-col ">
                <Col span={11} className=" max-[520px]:max-w-full max-[520px]:w-full">
                  <Form.Item name={["BookingCafe", "fName"]} required label="جزئیات را وارد کنید" className="w-full">
                    <Input placeholder="نام و نام خانوادگی" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
                  </Form.Item>

                  <Form.Item
                    name={["BookingCafe", "number"]}
                    label=""
                    rules={[
                      {
                        required: true,
                        len: 11,
                        message: "شماره موبایل را وارد کنید!",
                      },
                    ]}
                    className="w-full"
                  >
                    <Input placeholder="شماره تلفن" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
                  </Form.Item>
                </Col>

                <Col span={12} className=" max-[520px]:max-w-full max-[520px]:w-full">
                  <Form.Item name={["BookingCafe", "message"]} label="" className="w-full h-full">
                    <TextArea showCount maxLength={150} placeholder="پیام یا انتقاد" className="h-36 w-full text-white border-[0.3px] overflow-hidden border-brand border-solid rounded-2xl text-sm bg-transparent relative" />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>

            <Form.Item dir="rtl">
              <Button className="border-brand  w-full 2xl:w-64 bg-brand text-white  rounded-2xl h-fit py-2 px-12 text-xl" htmlType="submit">
                رزرو
              </Button>
            </Form.Item>

            <VerifyMobileModal openVerifyModal={openVerifyModal} setOpenVerifyModal={setOpenVerifyModal} />
          </Form>
        </Col>
      </Row>
    </Flex>
  );
};

export default FrmReservtionCafe;
