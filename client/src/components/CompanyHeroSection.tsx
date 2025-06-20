import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FaPlay } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

// Brand logos 
const logos = [
  { src: "https://img.icons8.com/?size=100&id=xuvGCOXi8Wyg&format=png&color=000000", alt: "LinkedIn", style: "left-20 top-1/4" },
  { src: "https://img.icons8.com/?size=100&id=17949&format=png&color=000000", alt: "Google", style: "left-1/3 top-8" },
  { src: "https://img.icons8.com/?size=100&id=62YmgvjaywD2&format=png&color=000000", alt: "Netflix", style: "left-1/4 bottom-20" },
  { src: "https://img.icons8.com/?size=100&id=zfHRZ6i1Wg0U&format=png&color=000000", alt: "Figma", style: "right-1/3 top-12" },
  { src: "https://img.icons8.com/?size=100&id=19318&format=png&color=000000", alt: "Youtube", style: "right-1/4 bottom-20" },
  { src: "https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=000000", alt: "Github", style: "right-[12%] top-1/3" },

];
const CompanyHeroSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, mirror: true, });
  }, []);

  return (
    <section
      className="relative text-center px-4 min-h-[85vh] bg-white overflow-hidden flex flex-col pt-32"
      data-aos="fade-down"
    >
      {/* Badge */}
      <Badge
        variant="secondary"
        className="mx-auto mb-5 text-orange-600 bg-orange-100 text-sm sm:text-base"
        data-aos="fade-up"
      >
        No.1 Job Hunt Website
      </Badge>

      {/* Heading */}
      <h1
        className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-snug sm:leading-tight tracking-tight text-black"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        Hire the Best  <br />
        Talent <span className="text-[#5aa8d6]">Fast.</span>
      </h1>

      {/* Subheading */}
      <p
        className="mt-5 sm:mt-6 text-gray-600 max-w-xl mx-auto text-sm sm:text-base md:text-lg"
        data-aos="fade-up"
        data-aos-delay="200"
      >
      Post jobs, manage candidates, and grow your dream team — all through a single, powerful hiring platform designed to simplify recruitment and help you find the perfect fit faster.
      </p>

      {/* Button */}
      <div
        className="mt-8 flex flex-col sm:flex-row justify-center gap-4 px-4"
        data-aos="zoom-in"
        data-aos-delay="400"
      >
        <Button
          variant="outline"
          className="flex items-center justify-center gap-2 !bg-[#0097b2] !text-white hover:!bg-[#007d94] w-full sm:w-auto"
        >
          <span className="bg-white p-2 rounded-full text-[#0097b2]">
            <FaPlay />
          </span>
          How It Works?
        </Button>
      </div>


      {/* Floating logos (animation) */}
      {logos.map((logo, idx) => (
        <div
          key={idx}
          className={`absolute w-8 h-8 ${logo.style} animate-float drop-shadow-md hidden sm:block`}
          data-aos="fade-in"
          data-aos-delay={idx * 150}
        >
          <img src={logo.src} alt={logo.alt} className="w-full h-full object-contain" />
        </div>
      ))}
    </section>
  );
};

export default CompanyHeroSection;
