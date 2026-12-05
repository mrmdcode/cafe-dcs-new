import { Image, Tabs } from "antd";
import LogoSamples from "./LogoSamples";
import WebSamples from "./WebSamples";
import NFCSamples from "./NFCSamples";

const Samples = () => {
  const items = [
    {
      key: "1",
      label: "همه",
      children: (
        <div className="flex flex-wrap max-sm:p-1 gap-5 items-center justify-center ">
          <Image.PreviewGroup>
            <WebSamples />
            <LogoSamples />
            <NFCSamples />
          </Image.PreviewGroup>
        </div>
      ),
    },
    {
      key: "2",
      label: "لوگو",
      children: (
        <div className="flex flex-wrap p-8 gap-5 items-center justify-center">
          <Image.PreviewGroup>
            <LogoSamples />
          </Image.PreviewGroup>
        </div>
      ),
    },
    {
      key: "3",
      label: "طراحی وب",
      children: (
        <div className="flex flex-wrap p-8 gap-5 items-center justify-center">
          <Image.PreviewGroup>
            <WebSamples />
          </Image.PreviewGroup>
        </div>
      ),
    },
    {
      key: "4",
      label: "NFC",
      children: (
        <div className="flex flex-wrap p-8 gap-5 items-center justify-center">
          <Image.PreviewGroup>
            <NFCSamples />
          </Image.PreviewGroup>
        </div>
      ),
    },
  ];
  return (
    <section
      id="samples"
      className="w-full bg-white flex p-2 justify-center items-center"
    >
      <div className="max-sm:py-8 max-sm:px-4 xl:py-14 flex flex-col gap-6 max-sm:w-full 3xl:w-4/5 4xl:w-3/4 5xl:w-3/5 justify-center items-center">
        <div className="max-sm:w-full md:w-3/4 flex flex-col gap-6  justify-center items-center">
          <h3 className="section-title-divider text-3xl before:bg-[#09B9BB] after:bg-white after:border-[#09B9BB]">
            آثار ما را ببینید
          </h3>
          <p className="text-[#656565] text-center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
        <div className="w-full">
          <Tabs
            itemColor="#fff"
            className="w-full flex justify-center items-center text-white"
            defaultActiveKey="1"
            items={items}
          />
        </div>
      </div>
    </section>
  );
};

export default Samples;
