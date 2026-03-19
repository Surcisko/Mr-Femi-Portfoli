import { PiStrategy } from "react-icons/pi";
import { FcWorkflow } from "react-icons/fc";
import { FaUserCheck } from "react-icons/fa";
import { BsRocketTakeoff } from "react-icons/bs";

const services = [
  {
    icon: <PiStrategy className="text-6xl mx-auto mb-4" />,
    title: "Strategic Business Development",
    description:
      "Helping businesses define clear growth strategies and scalable frameworks.",
    client:
      "For Established business owners looking to scale, enter new markets, or diversify their revenue streams.",

    outcome:
      "A documented growth strategy and a scalable framework that works even when you aren’t in the room",
    cta: "Apply for Strategy Audit",
  },

  {
    icon: <FcWorkflow className="text-6xl mx-auto mb-4" />,
    title: "Operational Systems & Process Structuring",
    description:
      "Designing systems that improve efficiency, accountability, and profitability.",
    client:
      "For Companies experiencing growing pains, bottlenecks, or a lack of team accountability.",
    outcome:
      "Reduced overhead, eliminated redundancies, and a clear Company Playbook for every department.",
    cta: "Streamline My Business",
  },

  {
    icon: <FaUserCheck className="text-6xl mx-auto mb-4" />,
    title: "Executive & Entrepreneur Coaching",
    description:
      "One-on-one coaching for founders and leaders seeking clarity and structure.",
    client:
      "High-performing leaders who feel isolated at the top or stuck in the weeds of daily tasks.",
    outcome:
      "Mental clarity, better decision-making speed, and a sustainable work-life integration",
    cta: "Schedule a Discovery Call",
  },

  {
    icon: <BsRocketTakeoff className="text-6xl mx-auto mb-4" />,
    title: "Startup Business Structuring",
    description:
      "Helping early-stage businesses move from idea to structured operation.",
    client:
      "Early-stage founders who have a concept but lack the legal, financial, or operational structure to launch.",
    outcome:
      "Investment-readiness, legal compliance, and a clear operational launchpad.",
    cta: "Structure My Idea",
  },
];

export const Services = () => {
  return (
    <section className="  text-center mt-25">
      <div className="xl:flex justify-center items-center gap-30">
        <h2 className="text-4xl font-semibold  text-white">
          Services That Drive Structured Business Growth
        </h2>

        <a href="/Blog">
          <button className=" hidden  xl:inline-block btn-medium font-semibold">
            Visit Blog
          </button>
        </a>
      </div>

      {/* Card Container */}
      <div className="grid xl:grid-cols-4 gap-10 max-w-8xl size-6xl mx-auto px-6 mt-8 cursor-pointer  text-center mb-6 ">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#4b7a74] rounded-xl overflow-hidden   text-center  transition-transform duration-300 hover:-translate-y-1 shadow-[0px_10px_30px_rgba(79,172,254,0.3)]"
          >
            <div className="text-gray-200 mt-8">{service.icon}</div>

            <div className="p-6 text-left">
              <h3 className="text-xl font-semibold text-white mt-2 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm mb-2">
                {service.description}
              </p>

              <p className="text-gray-300 text-sm mb-2">
                <span className="font-semibold text-white">Who is it for:</span>
                <br />
                {service.client}
              </p>

              <p className="text-gray-300 text-sm mb-2">
                <span className="font-semibold text-white">Outcome:</span>
                <br />
                {service.outcome}
              </p>

              <p className="text-gray-300 text-sm mt-4">
                <button className="btn-small">{service.cta}</button>
              </p>
            </div>
          </div>
        ))}

        <a href="/Blog">
          <button className=" btn-small xl:hidden font-semibold">
            Visit Blog
          </button>
        </a>
      </div>
    </section>
  );
};
