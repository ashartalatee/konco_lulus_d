import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Flow from "@/components/Flow";
import Testimonials from "@/components/Testimonials";
import ArticlesFaq from "@/components/ArticlesFaq";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <Flow />
        <Testimonials />
        <ArticlesFaq />
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
