import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import BeforeAfter from "@/components/BeforeAfter";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Providers from "@/components/Providers";
import Reviews from "@/components/Reviews";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Treatments />
      <BeforeAfter />
      <HowItWorks />
      <Pricing />
      <Providers />
      <Reviews />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
