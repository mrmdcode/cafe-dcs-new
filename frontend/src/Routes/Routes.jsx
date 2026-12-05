import { createBrowserRouter } from "react-router-dom";
import LandingPage, {
  landingPageLoader,
} from "../pages/clientPages/LandingPage";
import Menu, { menuPageLoader } from "../pages/clientPages/Menu";
import MainLayout, { footer_header_Loader } from "../layout/MainLayout";
import BookingVip, { bookingVipLoader } from "../pages/clientPages/BookingVip";
import BookingCafe, {
  bookingCafeLoader,
} from "../pages/clientPages/BookingCafe";
import AboutUs from "../pages/clientPages/AboutUs";
import NotFound from "../pages/clientPages/NotFound";
import CompanyLandingPage from "../pages/CompanyLandingPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <CompanyLandingPage />,
  },
  {
    path: ":username",
    element: <MainLayout />,
    loader: footer_header_Loader,
    children: [
      {
        path: "",
        element: <LandingPage />,
        loader: landingPageLoader,
      },
      {
        path: "menu",
        element: <Menu />,
        loader: menuPageLoader,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "booking-vip",
        element: <BookingVip />,
        loader: bookingVipLoader,
      },
      {
        path: "booking-cafe",
        element: <BookingCafe />,
        loader: bookingCafeLoader,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
