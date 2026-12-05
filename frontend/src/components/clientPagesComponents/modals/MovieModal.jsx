import { Modal, Checkbox, Input, Col, Row, Button, Popover, Flex } from "antd";
import { useState } from "react";
import interstellar from "../../../assets/images/clientImages/booking-vip/covers/interstellar.jpg";
import inception from "../../../assets/images/clientImages/booking-vip/covers/inception.jpg";
import tenet from "../../../assets/images/clientImages/booking-vip/covers/tenet.jpg";
import forrestGump from "../../../assets/images/clientImages/booking-vip/covers/forrest-gump.jpg";

const MovieModal = ({ openMovieModal, setOpenMovieModal, setMovieName }) => {
  const [Checked, setChecked] = useState(true);
  const [inputValue, setInputValue] = useState("");

  const filmJson = [
    {
      id: 1,
      name: "interstallar",
      img: interstellar,
    },
    {
      id: 2,
      name: "inception",
      img: inception,
    },
    {
      id: 3,
      name: "tenet",
      img: tenet,
    },
    {
      id: 4,
      name: "forrestGump",
      img: forrestGump,
    },
  ];

  return (
    <Modal
      dir="rtl"
      footer={null}
      centered
      open={openMovieModal}
      onCancel={() => {
        setOpenMovieModal(false);
      }}
      className=""
    >
      <Checkbox
        onChange={(e) => {
          setChecked(e.target.checked);
        }}
        checked={Checked}
      >
        انتخاب از فیلم های موجود
      </Checkbox>

      <Flex vertical>
        <Input placeholder="فیلم مورد نظر را جستجو کنید" disabled={Checked} onChange={(e) => setInputValue(e.target.value)} className="my-4 py-[9px]" id="searchBox" />

        <Button
          disabled={Checked}
          onClick={() => {
            setMovieName(inputValue);
            setOpenMovieModal(false);
          }}
          className=" border-brand bg-brand text-white  h-fit py-2 px-8 text-base"
        >
          ذخیره
        </Button>
      </Flex>

      <hr className="my-6" />

      <Row gutter={[0, 34]} className="items-center justify-between ">
        {filmJson.map((item) => (
          <Col
            key={item.id}
            onClick={(e) => {
              if (Checked) {
                console.log(e.target.alt);
                setMovieName(item.name);
                setOpenMovieModal(false);
              }
            }}
            span={11}
            className={`h-32 max-[450px]:h-fit max-w-32 rounded-xl shadow-xl ${Checked ? "cursor-pointer" : "cursor-not-allowed brightness-50"}  overflow-hidden`}
          >
            <img src={item.img} className="size-full" alt={item.name} />
          </Col>
        ))}
      </Row>
    </Modal>
  );
};

export default MovieModal;
