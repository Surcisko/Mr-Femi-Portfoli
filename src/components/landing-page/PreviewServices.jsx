import { FaChartLine } from "react-icons/fa";
import { GoGear } from "react-icons/go";
import { BiConversation } from "react-icons/bi";
import { GoTrophy } from "react-icons/go";

const services = [
  {
    icon: <FaChartLine className="text-6xl mx-auto mb-4" />,
    title: "Business Strategy & Growth Planning",
    description:
      "I build fast and responsive, and scalable websites using the modern technologies like React, Node.js and TailwindCSS",
  },

  {
    icon: <GoGear className="text-6xl mx-auto mb-4" />,
    title: "Operational Structure & Systems Development",
    description:
      "Every website I build is fully responsive and looks amazing on phones,tablets and desktops",
  },

  {
    icon: <BiConversation className="text-6xl mx-auto mb-4" />,
    title: "Executive & Entrepreneur Coaching",
    description:
      "Every website I build is fully responsive and looks amazing on phones,tablets and desktops",
  },

  {
    icon: <GoTrophy className="text-6xl mx-auto mb-4" />,
    title: "Executive & Entrepreneur Coaching",
    description:
      "Every website I build is fully responsive and looks amazing on phones,tablets and desktops",
  },
];

export const PreviewServices = () => {
  return (
    <div className="text-center py-4 px-2 text-white mt-60 ">
      <h2 className="text-4xl font-bold   mb-15">
        MY <span className="text-amber-200 px-1">SERVICES</span>
      </h2>

      {/* Card Container */}
      <div className="grid grid-cols-1  xl:grid-cols-2  max-w-5xl mx-auto size-5xl gap-20 cursor-pointer ">
        {services.map((services, key) => (
          <div
            key={key}
            className="bg-[#4b7a74] p-20  rounded-xl text-center w-full transition-transform duration-300 hover:-translate-y-1 "
          >
            <h3 className=" text-amber-200 mb-5">{services.icon}</h3>
            <h3 className="text-2xl font-semibold mb-5 ">{services.title}</h3>
            <p className="text-gray-300 text-lg">{services.description}</p>
          </div>
        ))}
      </div>
      <a href="/services">
        <button className="btn-medium mt-10 font-semibold">
          View All Services
        </button>
      </a>
    </div>
  );
};
