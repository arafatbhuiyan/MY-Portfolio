import React from "react";
import ProfessionalTraining from "./ProfessionalTraining";


const education = [
  {
    degree: "Secondary School Certificate (SSC)",
    institute: "Chandpur Tamiz Uddin High School",
    year: "2020 - 2021",
    status: "Passed",
    cgpa: "4.33 out of 5.00",
    img: "https://imglink.cc/cdn/UfIdnPnGQv.png",
  },

  {
    degree: "Diploma in Computer Science & Technology",
    institute: "Brahmanbaria Polytechnic Institute",
    year: "2021 - 2022",
    status: "Passed",
    cgpa: "3.00 out of 4.00",
    img: "https://imglink.cc/cdn/Lw7exUzE7Y.jpg",
  },
  {
    degree: "Bachelor’s Degree",
    institute: "Northern University Bangladesh",
    year: "2026 - Present",
    status: "Running",
    cgpa: "N/A",
    img: "https://imglink.cc/cdn/oNzScgqrio.jpg",
  },
  //    {
  //     degree: "Higher Secondary Certificate (HSC)",
  //     institute: "Your College Name Here",
  //     year: "2019 - 2021",
  //     status: "Passed",
  //     cgpa: "N/A",
  //     img: "https://i.ibb.co/7Q5cQ1d/education2.png",
  //   },
];

const Education = () => {
  return (
    <section id="education" className="bg-[#e5e5e5] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Education</h2>
          <p className="text-gray-600 mt-2">
            Here is my academic background and qualifications that helped build
            my technical foundation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-300 text-center flex flex-col items-center"
            >
              {/* Image */}
              <img
                className="h-40 w-full object-cover rounded-xl mb-4 shadow"
                src={edu.img}
                alt={edu.degree}
              />

              {/* Content */}
              <h3 className="text-lg font-semibold">{edu.degree}</h3>
              <p className="text-gray-600 mt-1">{edu.institute}</p>
              <p className="text-gray-500 text-sm mt-1">
                {edu.year} | {edu.status}
              </p>
              <p className="font-medium mt-2">CGPA: {edu.cgpa}</p>
            </div>

          ))}
        </div>
      </div>
      <ProfessionalTraining></ProfessionalTraining>
    </section>

  );
};

export default Education;
