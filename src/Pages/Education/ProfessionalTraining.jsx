import React from "react";
import Chandpur from "../../Img/Chandpur.png"

const ProfessionalTraining = () => {
  const ProfessionalTr = [
    {
      degree: "Complete Web Development Course",
      institute: "Programming Hero",
      year: "2024",
      status: "Completed",
      cgpa: "N/A",
      img: "https://imglink.cc/cdn/UfIdnPnGQv.png",
    },
    {
      degree: "React & Frontend Development",
      institute: "Online Platform",
      year: "2025",
      status: "Ongoing",
      cgpa: "N/A",
      img: "https://i.ibb.co/7Q5cQ1d/education1.png",
    },
    {
      degree: "Node.js & Backend Basics",
      institute: "Self Learning",
      year: "2025",
      status: "Completed",
      cgpa: "N/A",
      img: "https://i.ibb.co/7Q5cQ1d/education1.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 text-center">
      {/* Heading */}
      <div>
        <h2 className="text-3xl font-bold">Advanced Courses & Training</h2>
        <p className="text-gray-600 mt-2">
          Here are the advanced courses and industry-focused training programs
          <br />
          I have completed to enhance my technical skills and practical experience.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {ProfessionalTr.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center flex flex-col items-center"
          >
            {/* Image */}
            <img
              className="h-14 w-14 object-contain mb-4"
              src={item.img}
              alt={item.degree}
            />

            {/* Content */}
            <h3 className="font-semibold text-lg">{item.degree}</h3>
            <p className="text-gray-600">{item.institute}</p>
            <p className="text-sm text-gray-500">
              {item.year} | {item.status}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProfessionalTraining;