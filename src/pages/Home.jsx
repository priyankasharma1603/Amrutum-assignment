import ConsultationTabs from "../components/ConsultationTabs";
import DownloadSection from "../components/DownloadSection";
import Featured from "../components/Featured";
import Hero from "../components/Hero";
import JoinCircleOfCare from "../components/JoinCircleOfCare";
import TestimonialsFAQ from "../components/TestimonialsFAQ";
import WhyDoctorsChooseUs from "../components/WhyDoctorsChooseUs";
import ConnectSection from "../components/ConnectSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <WhyDoctorsChooseUs/>
      <JoinCircleOfCare/>
      <ConsultationTabs/>
      <TestimonialsFAQ/>
      <DownloadSection/>
      <ConnectSection />
      
    </>
  );
}
