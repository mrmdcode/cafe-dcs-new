import { Await, defer, useLoaderData } from "react-router-dom";
import BookingVipTitle from "../../components/clientPagesComponents/bookingVip/BookingVipTitle";
import FrmReservtionVip from "../../components/clientPagesComponents/bookingVip/FrmReservtionVip";
import { getData } from "../../utils/api";
import { Suspense } from "react";
import LoaderComponent from "../../components/clientPagesComponents/LoaderComponent";
import ErrorBoundary from "./ErrorBoundary";

const BookingVip = () => {
  const loaderData = useLoaderData();

  return (
    <Suspense fallback={<LoaderComponent />}>
      <Await
        resolve={Promise.all([loaderData.data.pageHeader]).then(
          (value) => value
        )}
        errorElement={<ErrorBoundary />}
      >
        {(value) => (
          <main className="w-full">
            <BookingVipTitle data={value[0].data.rsp}/>
            <FrmReservtionVip />
          </main>
        )}
      </Await>
    </Suspense>
  );
};

export default BookingVip;

export const bookingVipLoader = async ({ params }) => {
  const pageHeaderData = getData(params, "");
  return defer({
    data: { pageHeader: pageHeaderData },
  });
};
