import LandingPageSlider from "../../components/clientPagesComponents/landingPage/LandingPageSlider";
import Call from "../../components/clientPagesComponents/landingPage/Call";
import CoffeeMenu from "../../components/clientPagesComponents/landingPage/CoffeeMenu";
import CustomerReview from "../../components/clientPagesComponents/landingPage/CustomerReview";
import Discovery from "../../components/clientPagesComponents/landingPage/Discovery";
import Favorite from "../../components/clientPagesComponents/landingPage/Favorite";
import FavoriteFoods from "../../components/clientPagesComponents/landingPage/FavoriteFoods";
import Planning from "../../components/clientPagesComponents/landingPage/Planning";
import SnackMenu from "../../components/clientPagesComponents/landingPage/SnackMenu";
import WorkingHour from "../../components/clientPagesComponents/landingPage/WorkingHour";
import LoaderComponent from "../../components/clientPagesComponents/LoaderComponent";
import { Suspense } from "react";
import { Await, defer, useLoaderData } from "react-router-dom";
import { getData } from "../../utils/api";
import ErrorBoundary from "./ErrorBoundary";

const LandingPage = () => {
  const loaderData = useLoaderData();

  return (
    <Suspense fallback={<LoaderComponent />}>
      <Await
        resolve={Promise.all([
          loaderData.data.landingPage,
          loaderData.data.menuSections,
        ]).then((value) => value)}
        errorElement={<ErrorBoundary />}
      >
        {(value) => (
          <main className="w-full">
            <LandingPageSlider data={value[0].data.company} />
            <Discovery data={value[0].data.company} />
            <Planning data={value[0].data.company} />
            <Favorite data={value[0].data.company} />
            <CoffeeMenu data={value[1].data} />
            <FavoriteFoods data={value[0].data.company} />
            <SnackMenu data={value[1].data} />
            <CustomerReview data={value[0].data.company} />
            <Call data={value[0].data.company} />
            <WorkingHour data={value[0].data.company} />
          </main>
        )}
      </Await>
    </Suspense>
  );
};

export default LandingPage;

export const landingPageLoader = async ({ params }) => {
  const landingPageData = getData(params, "");
  const menuSectionData = getData(params, "/menu");
  return defer({
    data: { landingPage: landingPageData, menuSections: menuSectionData },
  });
};
