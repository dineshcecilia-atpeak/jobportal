
import { useEffect } from "react";
import { FaUserAlt, FaSearch, FaUpload, FaBriefcase } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
const steps = [
    {
        icon: <FaUserAlt className="text-orange-500 text-2xl" />,
        title: "Create a Company Account",
        description: "Sign up and set up your company profile.",
    },
    {
        icon: <FaSearch className="text-purple-500 text-2xl" />,
        title: "Post Your Jobs",
        description: "Add detailed listings with role descriptions and skills.",
    },
    {
        icon: <FaUpload className="text-cyan-600 text-2xl" />,
        title: "Connect with the Right Candidates",
        description: "Browse applications from qualified professionals who match your job requirements.",
    },
    {
        icon: <FaBriefcase className="text-yellow-500 text-2xl" />,
        title: "Track & Hire",
        description: "Review resumes, schedule interviews, and hire — all from one dashboard.",
    },
];

const CompanyHowItWorks = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);
    return (
        <section style={{ backgroundColor: "#fdfbfa" }} className="py-20 px-4 text-center">

            {/* HEADING */}
            <h2 className="text-3xl md:text-4xl font-bold text-black" data-aos="fade-up">
                Hire in <span style={{ color: "#5aa8d6" }}>4 Quick Easy Steps</span>
            </h2>

            {/* SUB-HEADING */}
            <p className="mt-4 text-gray-600 max-w-xl mx-auto text-base md:text-lg" data-aos="fade-down">
                Follow this simple process to find and hire the right talent effortlessly.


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

export default CompanyHowItWorks;
