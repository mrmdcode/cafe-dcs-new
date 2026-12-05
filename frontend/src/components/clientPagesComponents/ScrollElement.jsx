import { useInView } from "react-intersection-observer";

const ScrollElement = ({ children, styles,  transition}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });
  const transitions = `${transition ? transition : 'translate-y-10'}`

  return (
    <>
      <div
        ref={ref}
        className={`${
          inView ? "translate-y-0" : transitions 
        } transition-all duration-500 ${styles}`}
      >
        {children}
      </div>
    </>
  );
};

export default ScrollElement;