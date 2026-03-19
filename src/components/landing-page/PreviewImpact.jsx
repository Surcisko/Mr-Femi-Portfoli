import { GoRocket } from "react-icons/go";
import { BsBank } from "react-icons/bs";
import { GoTrophy } from "react-icons/go";
import { GiGraduateCap } from "react-icons/gi";

const impacts = [
  {
    icon: <BsBank className="text-6xl mx-auto mb-4" />,
    title: "Banking Experience",
    features: [
      "Banking experience at First Bank, Ibadan",

      "Exposure to financial systems and business operations",

      "Built strong foundations in strategic financial management",
    ],
  },

  {
    icon: <GoTrophy className="text-6xl mx-auto mb-4" />,
    title: "Leadership Role – 365moguls",
    features: [
      "Key leadership role in 365moguls",

      "Developed and empowered emerging entrepreneurs",

      "Led strategic initiatives for business growth",
    ],
  },

  {
    icon: <GoRocket className="text-6xl mx-auto mb-4" />,
    title: "Businesses Built From Scratch",
    features: [
      "Successfully built multiple ventures from the ground up",

      "Structured business systems for sustainability",

      "Implemented scalable operational frameworks",
    ],
  },

  {
    icon: <GiGraduateCap className="text-6xl mx-auto mb-4" />,
    title: "Entrepreneurs Mentored",
    features: [
      "Mentored aspiring entrepreneurs and startup founders",

      "Guided businesses through early-stage growth",

      "Helped leaders develop strategic clarity",
    ],
  },
];

export const PreviewImpact = () => {
  return (
    <div className="text-center">
      <h2 className="font-semibold text-white text-4xl mt-60 mb-7 text-center ml-2 p-8 ">
        Impact & Leadership <br />
        Experience
      </h2>
      <p className="text-gray-300 text-lg mb-4">
        A track record of building businesses, developing leaders, and creating
        measurable growth.
      </p>

      {/* Card Container */}
      <div className="grid grid-cols-1 xl:grid-cols-2  max-w-5xl mx-auto  size-5xl gap-20 cursor-pointer ">
        {impacts.map((impact, key) => (
          <div
            key={key}
            className="bg-[#4b7a74] p-20  rounded-xl text-center w-full transition-transform duration-300 hover:-translate-y-1"
          >
            <h3 className=" text-[#f1f7f6]">{impact.icon}</h3>
            <h3 className="text-2xl font-semibold mb-4 text-white">
              {impact.title}
            </h3>

            {impact.features.map((feature, key) => {
              return (
                <div key={key} className="  text-gray-300 text-[16px] ">
                  {console.log(feature)}
                  <ul>
                    <li>{feature}</li>
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
