import React from "react";
import AboutMe from "../../Img/AboutMe.png"

const About = () => {
  return (
    <div>
      <div className=" w-full max-w-7xl mx-auto bg-[#e5e5e5]">
        <h2 className=" text-3xl font-bold text-center pt-10 mb-10">
          ABOUT ME{" "}
        </h2>
        <div className="grid grid-cols-3 max-w-7xl mx-auto px-10">
          {/* left side */}
          <div className=" col-span-1 flex justify-center">
           <img className=" h-70 rounded-2xl mb-25" src={AboutMe} alt="" />
          </div>
          {/* Right side */}
          <div className=" col-span-2 text-md">
             <p>
              Passionate Frontend Developer with strong expertise in HTML, CSS,
              Tailwind CSS, JavaScript, and React. Possesses foundational
              knowledge of Node.js, Express.js, and MongoDB, building a solid
              path toward full-stack development.
            </p>
            <p>
              Skilled in creating responsive and interactive user interfaces.
              Experienced in writing clean, maintainable code and capable of
              implementing basic backend functionalities.
            </p>
            <p>
              Interested in transforming UI/UX designs into functional web
              applications, with a strong focus on performance optimization.
            </p>
            <p>
              Continuously improving skills by learning new technologies and
              staying up to date.
            </p>
            <p>
              Goal-oriented and committed to delivering smooth, engaging, and
              user-friendly digital experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
