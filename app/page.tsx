import WhyChooseUs from "@/component/WhyChooseUs";
import ServiceArea from "@/component/ServiceArea";
import SkinHero from "../component/SkinHero";
import TreatmentOptions from "@/component/TreatmentOptions";
import AdvancedTechnology from "@/component/WeightManagementProgramme";
import ExpertCare from "@/component/ExpertCare";
import DoctorSection from "@/component/doctor-section";
import Testimonials from "@/component/Testimonials";
import FinalCta from "@/component/FinalCta";
import BookingModal from "@/component/BookingModal";
import Footer from "@/component/Footer";
import ScrollReveal from "@/component/ScrollReveal";

export default function Home() {
  return (
    <>
      <SkinHero />
      <WhyChooseUs />
      <ServiceArea />
      <TreatmentOptions />
      <AdvancedTechnology />
      <ExpertCare />
      <DoctorSection />
      <Testimonials />
      <FinalCta />
      <Footer />
      <BookingModal />
      <ScrollReveal />
    </>
  );
}
