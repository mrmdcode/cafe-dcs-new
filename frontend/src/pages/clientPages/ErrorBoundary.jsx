const ErrorBoundary = () => {
  return (
    <div className="w-screen h-screen flex flex-col gap-2 p-8 justify-center items-center bg-[#182123] text-white">
      <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">با <span className="text-red-500">خطا</span> مواجه شدید !</h1>
        <div className="text-sm text-gray-400 flex flex-col gap-1">
          <p>- کمی بعد تلاش کنید</p>
          <p>- آدرس صفحه را بررسی کنید</p>
          <p>- اینترنت خود را چک کنید</p>
          <p>- بدون فیلتر شکن امتحان کنید</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorBoundary;
