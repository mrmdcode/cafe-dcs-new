import { Suspense, useEffect } from "react";
import Header from "../components/clientPagesComponents/header/Header";
import Footer from "../components/clientPagesComponents/Footer";
import {
  Await,
  Outlet,
  defer,
  useLoaderData,
  useLocation,
} from "react-router-dom";
import { getData } from "../utils/api";
import LoaderComponent from "../components/clientPagesComponents/LoaderComponent";
import ErrorBoundary from "../pages/clientPages/ErrorBoundary";
import "../assets/styles/clientPagesStyles/general.css";

const DEFAULT_BRAND_COLOR = "#eab308";

// رنگ برند هر کافه (template_data.brand_color) را روی متغیر --brand-color می‌گذارد
// تا حاشیه‌ها، دکمه‌ها و متن‌های رنگی به جای زرد ثابت، رنگ همان کافه را بگیرند.
const BrandColor = ({ color }) => {
  useEffect(() => {
    const isValid = typeof color === "string" && CSS.supports("color", color);
    const brand = isValid ? color : DEFAULT_BRAND_COLOR;
    const root = document.documentElement.style;
    root.setProperty("--brand-color", brand);
    root.setProperty("--scrollbar-color", brand);
    return () => root.removeProperty("--brand-color");
  }, [color]);
  return null;
};

const MainLayout = () => {
  const pathName = useLocation();
  const loaderData = useLoaderData();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathName]);

  useEffect(() => {
    document.documentElement.style.setProperty("--scrollbar-color", DEFAULT_BRAND_COLOR);
    document.documentElement.style.setProperty("--font", "yekan");
  }, []);

  return (
    <Suspense fallback={<LoaderComponent />}>
      <Await resolve={loaderData.data} errorElement={<ErrorBoundary />}>
        {(data) => (
          <div id="client-page" className="w-screen h-screen *:font-['yekan'] *:text-white">
            <BrandColor color={data.data.company?.template_data?.brand_color} />
            <Header data={data.data.company} />
            <Outlet />
            <Footer data={data.data.company} />
          </div>
        )}
      </Await>
    </Suspense>
  );
};

export default MainLayout;

export const footer_header_Loader = async ({ params }) => {
  const allData = getData(params, "");
  return defer({ data: allData });
};
