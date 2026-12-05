import { RouterProvider } from "react-router-dom";
import router from "./Routes/Routes";
import "./App.css";
import { ParallaxProvider } from "react-scroll-parallax";

const App = () => {
  return (
    <ParallaxProvider>
      <RouterProvider router={router} />
    </ParallaxProvider>
  );
};

export default App;
