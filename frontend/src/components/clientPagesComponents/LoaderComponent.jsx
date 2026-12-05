import "../../assets/styles/clientPagesStyles/loader.css";

const LoaderComponent = ({modal}) => {
  return (
    <div className="w-screen h-screen fixed z-50 top-0 right-0 overflow-x-hidden">
      <div className="w-full h-full relative flex justify-center items-center">
        <div className={`w-full h-full bg-[#182123] ${modal ? 'opacity-80' : 'opacity-100'} absolute bottom-0`}></div>
        <div className="loader"></div>
      </div>
    </div>
  );
};

export default LoaderComponent;
