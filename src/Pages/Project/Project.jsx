import React from "react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured shopping cart application with secure checkout, user authentication, and real-time inventory management.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tech: ["React", "Tailwind CSS", "Redux"]
  },
  {
    id: 2,
    title: "Dashboard UI Kit",
    description: "A responsive admin dashboard with dark/light mode, charts, and data tables. Designed for premium user experience.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tech: ["React", "JavaScript", "Tailwind CSS"]
  },
  {
    id: 3,
    title: "AI Image Generator",
    description: "A web app that connects to OpenAI API to generate unique images from text prompts with real-time preview.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tech: ["React", "API", "Tailwind CSS"]
  },
  {
    id: 4,
    title: "Social Media Clone",
    description: "A real-time social platform featuring posts, likes, comments, and user profiles with sleek animations.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tech: ["React", "Firebase", "Tailwind CSS"]
  }
];

const Project = () => {
  return (
    <div id="project" className="min-h-screen bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

        {/* Left Side - Sticky Information */}
        <div className="lg:w-1/2 lg:sticky lg:top-32 h-fit">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6 tracking-wide uppercase">
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            My Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Projects</span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            As a Frontend Developer, I specialize in building responsive, dynamic, and visually stunning web applications using <strong className="text-slate-800">React.js</strong>, <strong className="text-slate-800">JavaScript</strong>, and <strong className="text-slate-800">Tailwind CSS</strong>. Here are a few selected works that showcase my skills and passion for design.
          </p>
          <div className="hidden lg:flex items-center gap-4">
            <div className="h-[2px] w-16 bg-blue-600"></div>
            <span className="text-slate-400 text-sm font-medium uppercase tracking-widest">Scroll to explore</span>
          </div>
        </div>

        {/* Right Side - Project Grid (Narrower for smaller images) */}
        <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-slate-200 transform transition-all duration-500 hover:-translate-y-2 hover:shadow-xl cursor-pointer h-[200px]"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Dark Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"></div>

              {/* Hover Content container */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                <h3 className="text-xl font-bold text-white mb-2 drop-shadow-md line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-xs mb-4 leading-relaxed drop-shadow-sm line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-[10px] font-semibold text-white bg-white/20 backdrop-blur-md rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Project;
