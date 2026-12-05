import React, { Suspense } from "react";
import DiscoverMenu from "../../components/clientPagesComponents/menu/DiscoverMenu";
import MenuSection from "../../components/clientPagesComponents/menu/MenuSection";
import { Await, defer, useLoaderData } from "react-router-dom";
import LoaderComponent from "../../components/clientPagesComponents/LoaderComponent";
import { getData } from "../../utils/api";
import ErrorBoundary from "./ErrorBoundary";
import '../../assets/styles/clientPagesStyles/menu.css'

const Menu = () => {
  const loaderData = useLoaderData();
  return (
    <Suspense fallback={<LoaderComponent />}>
      <Await
        resolve={Promise.all([
          loaderData.data.menuPageData,
          loaderData.data.menuPageHeaderData,
        ]).then((value) => value)}
        errorElement={<ErrorBoundary />}
      >
        {(value) => (
          <main id="menu-page-main">
            <DiscoverMenu data={value[1].data.company.template_data} />
            <MenuSection data={value[0].data} />
          </main>
        )}
      </Await>
    </Suspense>
  );
};

export default Menu;

export const menuPageLoader = async ({ params }) => {
  const menuPageData = getData(params, "/menu");
  const menuPageHeaderData = getData(params, "");
  return defer({
    data: {
      menuPageData: menuPageData,
      menuPageHeaderData: menuPageHeaderData,
    },
  });
};
