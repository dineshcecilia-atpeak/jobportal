import { useEffect } from "react";
import job from '@/assets/job.jpg';
import AOS from "aos";
import "aos/dist/aos.css";
const InfoSection = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: false, mirror: true, });
    }, []);
    return (
        <section className="bg-white py-16 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10" >
                {/* Left Image */}
                <img
                    src={job}
                    alt="Company visual"
                    className="rounded-2xl w-full object-cover" data-aos="fade-down"
                />

                {/* Right Content */}
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" data-aos="slide-up"  >
                        Good Life Begins With <br /> A Good Company
                    </h1>
                    <p className="text-gray-600 mb-6 text-justify" data-aos="slide-up">
                        At our platform, we believe that remarkable companies deserve remarkable talent.
                        We're not just facilitating hiring — we're empowering organizations to build meaningful careers, foster innovation, and grow with purpose.
                        Join us in creating a space where values drive success, connections build communities, and every partnership moves us all forward.
                    </p>

                    <div className="flex gap-4" data-aos="slide-up" >
                        <button className="!bg-emerald-600 !text-white px-8 py-3 font-medium hover:!bg-emerald-700 transition">
                            Search Job
                        </button>
                    </div>
                </div>
            </div>
            {/* Stats section */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center" data-aos="slide-down">
                {[
                    { count: "12k+", label: "Clients worldwide", description: "Trusted by over 12,000 businesses across the globe for top-tier recruitment services.", },
                    { count: "20k+", label: "Active resume", description: "Thousands of qualified candidates with up-to-date resumes ready for new opportunities.", },
                    {
                        count: "18k+", label: "Companies", description: "Partnered with leading companies actively hiring across various industries.",
                    },
                ].map((stat, index) => (
                    <div key={index}>
                        <h2 className="text-3xl font-bold text-emerald-600" data-aos="fade-down">{stat.count}</h2>
                        <h3 className="mt-2 font-semibold text-gray-800" data-aos="fade-down">{stat.label}</h3>
                        <p className="text-gray-500 text-sm mt-1" data-aos="fade-down">{stat.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>

    );
};
export default InfoSection;
