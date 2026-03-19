import { IoBarChart } from "react-icons/io5";
import { IoStarOutline } from "react-icons/io5";
import { RxMagnifyingGlass } from "react-icons/rx";
import { FaChessKnight } from "react-icons/fa6";
import { ImUsers } from "react-icons/im";

export const Impact = () => {
  return (
    <section className=" mb-10  ">
      <div className="bg-white px-6 py-16 max-w-5xl mx-auto mt-22 text-center rounded-2xl">
        <h2 className="text-black text-5xl font-semibold mb-20 border-b-2 border-primary ">
          Impact
        </h2>

        <div className=" space-y-4">
          {/* Businesses helped */}
          <div className="mb-4">
            <h3>
              <IoBarChart className="text-6xl mx-auto mb-4 text-green-400" />
            </h3>
            <h3 className="text-2xl font-semibold">Businesses helped</h3>
            <p className="text-gray-600 p-6 text-lg">
              Helping entrepreneurs and organizations clarify their strategy,
              improve operational systems, and position their businesses for
              long-term growth.
            </p>
          </div>

          {/* Testimonials */}
          <div className="mb-4">
            <h3>
              <IoStarOutline className="text-6xl mx-auto mb-4 text-amber-300" />
            </h3>
            <h2 className="text-2xl font-semibold mb-1">Testimonials</h2>
            <div className="space-y-6">
              <div className="border p-6 rounded-lg">
                <p className="text-gray-600 italic">
                  "Working with Obafemi helped us create structure in our
                  business operations and scale with clarity."
                </p>

                <p className="mt-3 font-semibold">— Startup Founder</p>
              </div>

              <div className="border p-6 rounded-lg">
                <p className="text-gray-600 italic">
                  "His mentorship provided strategic direction that helped our
                  leadership team grow."
                </p>

                <p className="mt-3 font-semibold">— Business Executive</p>
              </div>
            </div>
          </div>

          {/* Case studies */}
          <div className="mb-4">
            <h3>
              <RxMagnifyingGlass className="text-6xl mx-auto mb-4 text-purple-600" />
            </h3>
            <h3 className="text-2xl font-semibold">Case studies</h3>
            <p className="text-gray-600 text-lg p-6">
              Supported entrepreneurs and organizations in building structured
              and scalable business systems.
            </p>
          </div>

          {/* Strategic contributions at 365moguls */}
          <div className="mb-4">
            <h3>
              <FaChessKnight className="text-6xl mx-auto mb-4" />
            </h3>
            <h3 className="text-2xl font-semibold">
              Strategic contributions at 365moguls
            </h3>
            <p className="text-gray-600 text-lg p-6">
              Contributed to business strategy development, leadership growth
              programs, and operational structuring for entrepreneurs within the
              365Moguls network.
            </p>
          </div>

          {/* Mentorship highlights */}
          <div>
            <h3>
              <ImUsers className="text-6xl mx-auto mb-4 text-blue-700" />
            </h3>
            <h3 className="text-2xl font-semibold">Mentorship highlights</h3>
            <p className="text-gray-600 text-lg p-6">
              Mentored aspiring entrepreneurs, helping them develop leadership
              capacity, business structure, and long-term growth strategies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
