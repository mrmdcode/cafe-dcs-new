import { useEffect } from "react";
import Nav from "./Nav";
import { storageUrl } from "../../../utils/api";

const Header = ({data}) => {
  const ogImageTag = document.querySelector('meta[property="og:image"]');
  const ogTitleTag = document.querySelector('meta[property="og:title"]');
  const ogDescriptionTag = document.querySelector(
    'meta[property="og:description"]'
  );
  const logoURL = data.template_data?.icon
    ? new URL(storageUrl(data.template_data.icon), window.location.origin).href
    : "";

  useEffect(() => {
    ogImageTag?.setAttribute("content", logoURL);
    ogTitleTag?.setAttribute("content", data.name ?? "");
    ogDescriptionTag?.setAttribute("content", data.template_data?.address ?? data.address ?? "");
  }, []);

  return (
    <header className="w-full flex justify-center items-start">
      <Nav data={data}/>
    </header>
  );
};

export default Header;
