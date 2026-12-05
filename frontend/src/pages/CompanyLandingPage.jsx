import AboutUsSection from "../components/companyLandingPage/AboutUsSection";
import Collaboration from "../components/companyLandingPage/Collaboration";
import Features from "../components/companyLandingPage/Features";
import ReadyTowork from "../components/companyLandingPage/ReadyTowork";
import Samples from "../components/companyLandingPage/samples/Samples";
import ScrollToHashElement from "../components/companyLandingPage/ScrollToHashElement";
import Services from "../components/companyLandingPage/Services";
import Statistics from "../components/companyLandingPage/Statistics";
import WhoWeAre from "../components/companyLandingPage/WhoWeAre";
import Header from "../components/companyLandingPage/header/Header";
import DevelopWebsite from "../components/companyLandingPage/DevelopWebsite";
import Plans from "../components/companyLandingPage/Plans";
import PlansSuggestion from "../components/companyLandingPage/PlansSuggestion";
import Clients from "../components/companyLandingPage/Clients";
import ContactUs from "../components/companyLandingPage/ContactUs";
import Map from "../components/companyLandingPage/Map";
import Footer from "../components/companyLandingPage/Footer";
import ScrollToTopBtn from "../components/companyLandingPage/ScrollToTopBtn";
import "../assets/styles/companyPageStyles/general.css";
import { useEffect } from "react";

const CompanyLandingPage = () => {

  useEffect(() => {
    document.documentElement.style.setProperty("--scrollbar-color", "#09B9BB");
    document.documentElement.style.setProperty("--font", "vazir");
  }, []);

  return (
    <div
      id="company-landing-page"
      className="app-con w-screen h-screen *:text-black *:font-['vazir'] *:font-semibold"
    >
      <ScrollToTopBtn />
      <ScrollToHashElement />
      <Header />
      <main>
        <AboutUsSection />
        <WhoWeAre />
        <Collaboration />
        <Services />
        <ReadyTowork />
        <Features />
        <Statistics />
        <Samples />
        <DevelopWebsite />
        <Plans />
        <PlansSuggestion />
        <Clients />
        <ContactUs />
        <Map />
      </main>
      <Footer />
    </div>
  );
};

export default CompanyLandingPage;
