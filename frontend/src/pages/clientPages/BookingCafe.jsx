import { Suspense } from "react";
import LoaderComponent from "../../components/clientPagesComponents/LoaderComponent";
import BookingCafeTitle from "../../components/clientPagesComponents/bookingCafe/BookingCafeTitle";
import FrmReservtionCafe from "../../components/clientPagesComponents/bookingCafe/FrmReservtionCafe";
import { getData } from "../../utils/api";
import { Await, defer, useLoaderData } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import DisablePage from "../../components/clientPagesComponents/bookingVip/disablePage";

const BookingCafe = () => {
  const loaderData = useLoaderData();

  return (
    // <Suspense fallback={<LoaderComponent />}>
    //   <Await resolve={Promise.all([loaderData.data.pageHeader, loaderData.data.pageForm, loaderData.data.params]).then((value) => value)} errorElement={<ErrorBoundary />}>
    //     {(value) => (
    <main className="w-full">
      <DisablePage />
      {/* <BookingCafeTitle data={value[0].data.rsp}/>
            <FrmReservtionCafe data={value[1].data} params={value[2].username}/> */}
    </main>
    //     )}
    //   </Await>
    // </Suspense>
  );
};

export default BookingCafe;

export const bookingCafeLoader = async ({ params }) => {
  const pageHeaderData = getData(params, "");
  const pageFormData = getData(params, "/tables");

  return defer({
    data: {
      pageHeader: pageHeaderData,
      pageForm: pageFormData,
      params: params,
    },
  });
};
