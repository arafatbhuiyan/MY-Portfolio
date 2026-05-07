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
  // ---------------------------


  const handelDownloadCv = () =>{
    alert("I didn't add a Cv")
    
  }



  return (
    
    <div className="relative bg-[#001219] w-full h-screen max-w-7xl mx-auto">
      <DotLottieReact
        src="https://lottie.host/ec4f2536-a528-484d-aaeb-792393f387bb/PUSCGPURJo.lottie"
        loop
        autoplay
        className="absolute w-full h-full object-cover opacity-50 pointer-events-none"
      />

      <div className="absolute inset-0 grid grid-cols-2 px-10 z-10">
        {/* left side */}
        <div className="text-white mt-30">
          <h1 className="text-3xl font-bold">MD ARAFAT BHUIYAN</h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-black mt-3 text-blue-500 ">
            {displayText}
            <span className="border-r-4 border-slate-900 ml-1 animate-pulse"></span>
          </h2>
          <h3 className=" mt-7 ">
            As a Frontend Developer, I specialize in creating visually appealing
            and responsive web interfaces using React and modern CSS frameworks.
            I aim to write clean, maintainable code and deliver seamless user
            experiences.
          </h3>
          <div className=" flex gap-4 mt-16">
            <button onClick={handelDownloadCv} className=" flex bg-[#02c39a] text-black px-7 py-3 rounded-md border border-[#02c39a] transition-all duration-300 ease-in-out hover:bg-transparent hover:text-[#02c39a] hover:shadow-lg active:scale-95">
              Download CV <MdOutlineFileDownload size={25} className=" ml-3" />
            </button>
            <button className="bg-[#02c39a] text-black px-7 py-3 rounded-md border border-[#02c39a] transition-all duration-300 ease-in-out hover:bg-transparent hover:text-[#02c39a] hover:shadow-lg active:scale-95">
              About Me
            </button>
          </div>
        </div>

        {/* Right side */}
        <div className="text-white flex items-center justify-center">
          <img className="h-90" src={Banner} alt="" />
        </div>
      </div>
    </div>
    
  );
};

export default Home;




// import { useEffect, useState } from "react";

// const TypeWriter = () => {
//   const text = "Frontend Developer";
//   const [displayText, setDisplayText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const speed = isDeleting ? 80 : 120;

//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         setDisplayText(text.substring(0, index + 1));
//         setIndex(index + 1);

//         if (index === text.length) {
//           setIsDeleting(true);
//         }
//       } else {
//         setDisplayText(text.substring(0, index - 1));
//         setIndex(index - 1);

//         if (index === 0) {
//           setIsDeleting(false);
//         }
//       }
//     }, speed);

//     return () => clearTimeout(timer);
//   }, [index, isDeleting]);

//   return (
//     <h2 className="text-3xl font-bold text-white">
//       {displayText}
//       <span className="border-r-2 border-white ml-1 animate-pulse"></span>
//     </h2>
//   );
// };

// export default TypeWriter;
