import { FaLinkedin } from "react-icons/fa";
import { FaRegEnvelope } from "react-icons/fa";

export const Contact = () => {
  return (
    <section className="mb-10">
      <div className="text-white px-20 py-15 rounded-2xl bg-gray-50/30 shadow-[0px_10px_30px_rgba(79,172,254,0.3)] mt-30">
        <div className="space-y-4 mb-5">
          <a className="flex text-center gap-2 cursor-pointer">
            <FaLinkedin className="text-2xl text-amber-200" /> Linkedin Link
            <span className="text-yellow-100 ">here</span>
          </a>

          <a className="flex text-center gap-2 cursor-pointer">
            <FaRegEnvelope className="text-2xl text-amber-200 " />
            Example.gmail.com
          </a>
        </div>

        <h2 className="text-center text-2xl font-semibold mt-10 md:mt-0">
          Contact Me
        </h2>
        <p className="text-center text-gray-200 mb-5">
          Let’s Build Something Structured
        </p>

        <form>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Full Name</label>
            <div className=" flex  gap-3">
              <input
                type="text"
                placeholder="First Name"
                className=" w-1/2 border-2  border-white rounded-lg bg-transparent p-3"
              />
              <input
                type="text"
                placeholder="Second Name"
                className=" w-1/2 border-2  border-white rounded-lg bg-transparent p-3"
              />
            </div>

            <div className=" mt-4 mb-4">
              <label className="block mb-1 font-semibold">Email</label>
              <input
                type="email"
                placeholder="example.gmail.com"
                className=" w-full border-2  border-white rounded-lg bg-transparent p-3"
              />
            </div>

            <div>
              <label className="block mb-1  font-semibold">Message</label>
              <textarea className=" w-full border-2 border-white rounded-lg bg-transparent h-40 p-3 resize-none " />
            </div>

            <button className="w-full p-3 bg-green-500 mt-1 text-white rounded-md">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
