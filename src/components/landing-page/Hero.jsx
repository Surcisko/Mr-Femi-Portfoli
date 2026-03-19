import { Typewriter } from "react-simple-typewriter";

export const Hero = () => {
  return (
    <div className="mt-48 flex justify-items-start  ">
      <div className="relative  ">
        <h1 className="font-bold text-3xl md:text-6xl    text-white">
          <span className="text-green-400 text-4xl/25  md:text-5xl/25 ">
            <Typewriter
              words={[
                "Strategic Business Leader",
                "Growth Architect",
                "Transformational Coach",
              ]}
              loop
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={80}
              delaySpeed={100}
            />
          </span>
          <br />
          This is
          <span>
            Obafemi
            <br /> Samson Ogunyoye
          </span>
        </h1>

        <p className="text-gray-300 max-w-125   text-2xl/tight py-5 ">
          Helping entrepreneurs and organizations build structured, scalable,
          and sustainable businesses.
        </p>

        <div className="mt-12 flex gap-8 ">
          <a href="">
            <button className="btn-medium">Work With Me</button>
          </a>
          <a href="/blog">
            <button className="btn-medium outline">Read the Blog</button>
          </a>
        </div>
      </div>
    </div>
  );
};
