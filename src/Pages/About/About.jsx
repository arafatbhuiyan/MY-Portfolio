import React from "react";
import AboutMe from "../../Img/AboutMe.png"

const About = () => {
  return (
    <div id="about" className="py-16 bg-white relative overflow-hidden font-sans">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-60 translate-y-1/3 -translate-x-1/3"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
            Discover More
          </div>
          <h2 className="text-3xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Me</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mt-4 text-base sm:text-lg leading-relaxed px-4">
            Here is a short introduction about my skills, experience, and passion for modern web development.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left side Image */}
          <div className="lg:w-2/5 flex justify-center relative">
            {/* Image frame decoration */}
            <div className="absolute inset-0 border-4 border-blue-100 rounded-3xl transform translate-x-1 translate-y-1 -z-10 hidden md:block"></div>
            <img
              className="w-52 sm:w-60 lg:w-64 h-auto object-cover rounded-3xl shadow-2xl shadow-blue-200/50 transform transition-transform duration-500 hover:scale-[1.02]"
              src={AboutMe}
              alt="MD Arafat Bhuiyan"
            />
          </div>

          {/* Right side Content */}
          <div className="lg:w-3/5 text-slate-600 text-base sm:text-lg leading-snug space-y-4 text-left">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-blue-600 first-letter:mr-3 first-letter:float-left">
              Passionate Frontend Developer with strong expertise in HTML, CSS, Tailwind CSS, JavaScript, and React. I possess foundational knowledge of Node.js, Express.js, and MongoDB, actively building a solid path toward full-stack development.
            </p>
            <p>
              I am highly skilled in creating responsive and interactive user interfaces. I have a strong track record of writing clean, maintainable code and I am capable of implementing basic backend functionalities to support comprehensive application features.
            </p>
            <p className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm text-slate-800 font-medium">
              "Interested in transforming UI/UX designs into functional web applications, with a strong focus on performance optimization and pixel-perfect accuracy."
            </p>
            <p>
              I believe in continuously improving my skills by learning new technologies and staying up to date with modern web development trends. Goal-oriented and committed to delivering smooth, engaging, and user-friendly digital experiences.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 justify-start">
              <div className="px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">1+</span>
                <span className="text-sm font-bold text-slate-500 uppercase leading-tight">Years of<br />Experience</span>
              </div>
              <div className="px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">10+</span>
                <span className="text-sm font-bold text-slate-500 uppercase leading-tight">Projects<br />Completed</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
