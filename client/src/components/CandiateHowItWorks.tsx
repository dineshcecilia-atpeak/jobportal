
import  { useEffect } from "react";
import { FaUserAlt, FaSearch, FaUpload, FaBriefcase } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
const steps = [
    {
        icon: <FaUserAlt className="text-orange-500 text-2xl" />,
        title: "Create an Account",
        description: "Sign up to access job opportunities quickly and easily.",
    },
    {
        icon: <FaSearch className="text-purple-500 text-2xl" />,
        title: "Search Job",
        description: "Find jobs tailored to your skills and preferences.",
    },
    {
        icon: <FaUpload className="text-cyan-600 text-2xl" />,
        title: "Upload CV/Resume",
        description: "Let employers see why you’re the best fit.",
    },
    {
        icon: <FaBriefcase className="text-yellow-500 text-2xl" />,
        title: "Get Job",
        description: "Secure your dream job and start your career journey.",
    },
];

const HowItWorks = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);
    return (
        <section style={{ backgroundColor: "#fdfbfa" }} className="py-20 px-4 text-center">

            {/* HEADING */}
            <h2 className="text-3xl md:text-4xl font-bold text-black" data-aos="fade-up">
                Get Hired in <span style={{ color: "#5aa8d6" }}>4 Quick Easy Steps</span>
            </h2>

            {/* SUB-HEADING */}
            <p className="mt-4 text-gray-600 max-w-xl mx-auto text-base md:text-lg" data-aos="fade-down">
                Follow this simple process to land your next job
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {steps.map((step, index) => (
                    <div key={index} className="shadow-md hover:shadow-xl p-6 rounded-xl text-left bg-white border"
                        data-aos="fade-down" >
                        <div>{step.icon}</div>
                        <h3 className="font-semibold text-lg text-black mt-4">{step.title}</h3>
                        <p className="text-sm text-gray-600 mt-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
