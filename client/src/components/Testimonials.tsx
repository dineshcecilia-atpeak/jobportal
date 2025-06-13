
import  { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
const steps = [
    {
        title: "Amazing services",
        description: "The attention to detail in the design is amazing and thoughtful. Everything feels natural, intuitive, and incredibly easy to use. Our clients instantly noticed the refreshing difference right away.",
        name: "Cecilia Dinesh",
        role: "UI/UX Designer",
        avatar: (
            <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="profile" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        ),
    },
    {

        title: "Highly Recommend It!",
        description: "As a developer, I appreciate the flexibility and power of the tools provided. The integration with our existing systems was smooth and support was quick to respond.",
        name: "Chris Evans",
        role: "Software Engineer",
        avatar: (
            <Avatar>
                <AvatarImage src="https://raw.githubusercontent.com/alohe/avatars/main/png/3d_4.png" alt="profile" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        ),
    },
    {

        title: "Game-Changer for Startups",
        description: "This service gave our small team access to features we thought only large enterprises could afford. It helped us scale fast without compromising on quality.",
        name: "Brat Pitt",
        role: "Startup Founder",
        avatar: (
            <Avatar>
                <AvatarImage src="https://raw.githubusercontent.com/alohe/avatars/main/png/teams_8.png" alt="profile" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        ),
    },
    {

        title: "A Seamless Experience",
        description: "This platform has completely transformed how our team collaborates. The user interface is clean, and the response time is impressive. We saw a 40% boost in productivity within the first month.",
        name: "Emma Watson",
        role: "Product Manager",
        avatar: (
            <Avatar>
                <AvatarImage src="https://raw.githubusercontent.com/alohe/avatars/main/png/teams_4.png" alt="profile" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        ),
    },
];

const Testimonials = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);
    return (
        <section className="bg-white py-20 px-4 text-center">

            {/* HEADING */}
            <h2 className="text-3xl md:text-4xl font-bold text-black" data-aos="fade-up">
                Testimonials from  <span style={{ color: "#e09040" }}>Our Cuctomers</span>
            </h2>

            {/* SUB-HEADING */}
            <p className="mt-4 text-gray-600 max-w-xl mx-auto text-base md:text-lg" data-aos="fade-down">
                Trusted by Thousands, Loved by Many
            </p>


            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {steps.map((step, index) => (
                    <div
                        key={index} className="shadow-md hover:shadow-xl p-6 rounded-xl text-left bg-white border"
                        data-aos="fade-down"
                    >
                        <h3 className="font-semibold text-lg text-black mt-2" data-aos="fade-down">{step.title}</h3>
                        <p className="text-sm text-gray-600 mt-2 text-justify" data-aos="fade-down">{step.description}</p>

                        {/* Avatar  */}
                        <div className="mt-6 mb-4 flex items-center gap-4">
                            {step.avatar}
                            <div className="-mt-1 -ml-1"> 
                                <p className="font-semibold text-black" data-aos="fade-down">{step.name}</p>
                                <p className="text-sm text-gray-500" data-aos="fade-up">{step.role}</p>
                            </div>
                        </div>


                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
