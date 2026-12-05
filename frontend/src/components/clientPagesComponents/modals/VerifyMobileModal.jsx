import { Button, Form,  InputNumber, Modal } from "antd";

const VerifyMobileModal = ({ openVerifyModal, setOpenVerifyModal }) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log(values);
  };

  return (
    <Modal
      dir="rtl"
      footer={null}
      centered
      open={openVerifyModal}
      // open={true}
      onCancel={() => {
        setOpenVerifyModal(false);
      }}
      className=""
      
    >
      <h1 className="text-white my-8 text-3xl">شماره تلفن را تایید کنید !</h1>
      <Form layout="vertical" form={form} name="VerifyModal" onFinish={onFinish} className="flex flex-col justify-center mt-16 items-center">
        <Form.Item name={["VerifyModal", "code"]} label="جزئیات را وارد کنید" className="w-full">
          <InputNumber placeholder="کد تایید" className="border-[0.3px] w-full border-brand placeholder:text-gray-400 border-solid text-white py-3 px-4  rounded-2xl text-sm bg-transparent" />
        </Form.Item>

        <Form.Item dir="rtl">
          <Button
            className="border-brand bg-brand text-white mt-4 rounded-2xl h-fit py-2 px-12 text-xl"
            onClick={() => {
              setOpenVerifyModal(true);
            }}
            htmlType="submit"
          >
            تایید
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default VerifyMobileModal;
