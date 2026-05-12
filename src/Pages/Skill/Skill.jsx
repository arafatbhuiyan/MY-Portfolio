import React from "react";

const skills = [
  { name: "HTML", img: "https://i.ibb.co/MxpLfr6R/folder-11570267.png" },
  { name: "CSS", img: "https://i.ibb.co/mrw6w5Yg/css-10356624.png" },
  { name: "Tailwind", img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
  { name: "Bootstrap", img: "https://i.ibb.co/KjcqTYGd/bold-5086969.png" },
  { name: "JavaScript", img: "https://i.ibb.co/FbYRQ3sh/js-file-9695720.png" },
  { name: "React.js", img: "https://i.ibb.co/vvgXn7pn/react-1183621.png" },
  { name: "Node.js", img: "https://i.ibb.co/Y7kp6n5D/programing-15484303.png" },
  { name: "Express.js", img: "https://i.ibb.co/rRrQvdhY/expressjs-logo.png" },
  { name: "MongoDB", img: "https://imglink.cc/cdn/oe8cL5zRlT.png" },
  { name: "Firebase", img: "https://imglink.cc/cdn/pNvwkszKSi.png" },
  { name: "GitHub", img: "https://i.ibb.co/W4mM8vcn/social-16065963.png" },
  { name: "Git", img: "https://imglink.cc/cdn/zMCU7S_kdx.png" },
];

const Skill = () => {
  return (
    <section id="skill" className="py-5 max-w-7xl mx-auto px-6">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">My Technical Skills</h1>
        <p className="text-gray-600 mt-2">
          Here are the technologies and tools I use to build modern, <br />
          responsive, and user-friendly web applications.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-5 bg-white rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              className="h-14 w-14 object-contain"
              src={skill.img}
              alt={skill.name}
            />
            <p className="mt-3 font-medium text-gray-700">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;