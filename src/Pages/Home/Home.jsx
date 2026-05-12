import React, { useEffect, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { MdOutlineFileDownload } from "react-icons/md";
import Banner from "../../../public/Banner.png";

const Home = () => {
  const text = "Frontend Developer";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const speed = isDeleting ? 60 : 120;
    const timer = setTimeout(() => {
      if (!isDeleting && index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        setIndex(index + 1);
      } else if (isDeleting && index > 0) {
        setDisplayText(text.slice(0, index - 1));
        setIndex(index - 1);
      } else if (!isDeleting && index === text.length) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && index === 0) {
        setIsDeleting(false);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  const handelDownloadCv = () => {
    alert("I didn't add a Cv");
  };

  return (
    <div id="home" className="relative bg-[#001219] w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
      {/* Background Lottie Animation */}
      <DotLottieReact
        src="https://lottie.host/ec4f2536-a528-484d-aaeb-792393f387bb/PUSCGPURJo.lottie"
        loop
        autoplay
        className="absolute w-full h-full object-cover opacity-30 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-8">

        {/* Left Side Content */}
        <div className="flex-1 text-center lg:text-left mt-8 lg:mt-0">
          <div className="inline-block px-4 py-2 bg-[#02c39a]/10 border border-[#02c39a]/20 text-[#02c39a] rounded-full text-sm font-semibold mb-6 tracking-wide uppercase backdrop-blur-sm">
            Welcome to my world
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            <span className="block mb-2">Hi, I'm</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#02c39a] lg:whitespace-nowrap">MD ARAFAT BHUIYAN</span>
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-300 mb-6 h-10">
            I'm a <span className="text-[#02c39a]">{displayText}</span>
            <span className="border-r-4 border-[#02c39a] ml-1 animate-pulse"></span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            As a passionate Frontend Developer, I specialize in creating visually appealing,
            highly responsive web interfaces using React and modern CSS frameworks.
            I focus on writing clean, maintainable code to deliver seamless digital experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
            <button
              onClick={handelDownloadCv}
              className="w-full sm:w-auto flex items-center justify-center bg-gradient-to-r from-[#02c39a] to-[#02a080] text-white px-8 py-3.5 rounded-full shadow-lg shadow-[#02c39a]/30 transition-all duration-300 hover:shadow-[#02c39a]/50 hover:-translate-y-1 font-bold text-sm uppercase tracking-wide"
            >
              Download CV <MdOutlineFileDownload size={22} className="ml-2" />
            </button>
            <a
              href="#about"
              className="w-full sm:w-auto flex items-center justify-center bg-transparent text-white px-8 py-3.5 rounded-full border border-gray-600 transition-all duration-300 hover:border-white hover:bg-white/5 font-bold text-sm uppercase tracking-wide"
            >
              About Me
            </a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Decorative blur blob behind image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[300px] h-[250px] sm:h-[300px] bg-[#02c39a] opacity-20 blur-[80px] sm:blur-[100px] rounded-full"></div>

          <img
            className="w-64 sm:w-80 md:w-80 lg:w-[350px] object-contain drop-shadow-2xl relative z-10 animate-[float_6s_ease-in-out_infinite]"
            src={Banner}
            alt="MD Arafat Bhuiyan"
            style={{
              animation: "float 6s ease-in-out infinite"
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
};

export default Home;
