export const Blog = () => {
  return (
    <section className="mb-10">
      <div className="mt-22 md:flex max-w-6xl mx-auto p-6 gap-4 bg-gray-50/50  min-h-screen font-sans text-gray-800  ">
        <div className="  xl:justify-start  grid grid-rows-5 size-70   ">
          <aside className="lg:col-span-1 space-y-4">
            <h3 className="text-xl text-white font-bold justify-start border-b-2 border-primary pb-2">
              Categories
            </h3>

            <div className="flex justify-items-start items-center border-l-10 py-4 font-bold cursor-pointer px-10 border-blue-500 bg-white rounded-2xl shadow-sm hover:shadow-sky-300 transition-shadow ">
              <a className=" cursor-pointer ">Business Strategy</a>
            </div>

            <div className="flex justify-items-start items-center border-l-10 py-4 font-bold cursor-pointer px-10 border-green-500 bg-white rounded-2xl shadow-sm hover:shadow-green-300 transition-shadow">
              <a className=" cursor-pointer ">Leadership</a>
            </div>

            <div className=" flex justify-items-start items-center border-l-10 py-4 font-bold cursor-pointer px-10 border-purple-500 bg-white rounded-2xl shadow-sm hover:shadow-purple-300 transition-shadow">
              <a className=" cursor-pointer ">Enterpreneurship</a>
            </div>

            <div className="flex justify-items-start items-center border-l-10 py-4 font-bold cursor-pointer px-10 border-orange-500 bg-white rounded-2xl shadow-sm hover:shadow-orange-300 transition-shadow">
              <a className=" cursor-pointer ">Systems & Operations</a>
            </div>

            <div className="flex justify-items-start items-center border-l-10 py-4 font-bold cursor-pointer px-10 border-yellow-500 bg-white rounded-2xl shadow-sm hover:shadow-yellow-300 transition-shadow">
              <a className=" cursor-pointer ">Faith-Based Leadership</a>
            </div>
          </aside>
        </div>

        <main className="max-w-5xl mt-50 md:mt-0 bg-white min-h-screen  md:w-115 lg:w-180 xl:w-200 rounded-2xl shadow-md px-10 py-10 text-start ">
          <article>
            <div class="relative h-80 w-full bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                alt="Featured Image"
                className="w-full h-full object-cover"
              />
            </div>

            <div className=" p-8 space-x-4 text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">
              <span>{new Date().toLocaleDateString()}</span>

              <span className="text-secondary/70">•</span>
              <span className="text-secondary/70"> BUSINESS STRATEGY</span>
            </div>

            <h1 className=" text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-8">
              The Foundation of Scalable Business Frameworks
            </h1>

            <div className="prose prose-lg max-w-none text-gray-600">
              <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">
                1. Defining Your Core Growth Strategy
              </h2>
              <p className="mb-6 leading-relaxed">
                Before you can build systems, you must define the direction. A
                clear growth strategy isn't just about revenue; it's about
                identifying the repeatable patterns that allow for expansion
                without chaos.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">
                2. Implementation & Accountability
              </h2>
              <p className="mb-6 leading-relaxed">
                Once the strategy is set, the focus shifts to execution. This is
                where systems meet leadership, ensuring that every team member
                knows their role in the bigger picture.
              </p>
            </div>

            <section className="mt-16 p-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Ready to level up your leadership?
              </h3>
              <p className="text-gray-600 mb-8">
                Join our community for weekly insights on strategy, systems, and
                faith-based growth.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-3 bg-secondary text-white font-bold rounded-full hover:bg-primary hover:text-secondary transform hover:scale-105 transition">
                  Subscribe
                </button>
                <button className="px-8 py-3 border-2 border-secondary text-secondary font-bold rounded-full hover:bg-blue-50 transform hover:scale-105 transition">
                  Contact Us
                </button>
              </div>
            </section>
          </article>
        </main>
      </div>
    </section>
  );
};
