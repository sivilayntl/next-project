import About from "./components/about";
import Hero from "./components/hero";
import AboutImage0 from "@/public/about-0.gif";
import AboutImage1 from "@/public/about-1.gif";
import AboutImage2 from "@/public/about-2.gif";

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center flex-col">
      <Hero />
      <About
        title="We are a Laos-based IT startup aiming for the global market."
        subTitle="IT Specialized Company Based in Laos"
        description="We are targeting not only the local market in Laos but also
          neighboring Southeast Asian countries and the Northeast Asian market,
          including South Korea."
        image={AboutImage0}
        type="A"
      />
      <About
        title="We can provide anything related to IT for our customers."
        subTitle="Anything related to IT that our customers need and desire."
        description="We provide comprehensive outsourcing development services in the IT sector as well as consulting on IT business."
        image={AboutImage1}
        type="B"
      />
      <About
        title="We are also developing and operating our own IT services."
        subTitle="Bringing various IT services to Lao society."
        description="We develop and implement IT services utilizing various technologies and operate them within Lao society."
        image={AboutImage2}
        type="A"
      />
    </main>
  );
}
