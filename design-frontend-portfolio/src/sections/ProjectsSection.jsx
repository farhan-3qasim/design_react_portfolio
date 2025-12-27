import ProjectCard from "../components/ProjectCard";

function ProjectsSection() {
  const projects = [
    {
      title: "Portfolio Landing Page",
      type: "Frontend Development",
      description: "A simple React landing page for practice",
      tools: ["React", "HTML", "CSS"],
    },
    {
      title: "Brand Logo Design",
      type: "Design",
      description: "Logo concept for a small business",
      tools: ["Figma", "Illustrator"],
    },
    {
      title: "Dashboard UI Mockup",
      type: "Design + Frontend",
      description: "Dashboard prototype with design and React implementation",
      tools: ["Figma", "React", "Tailwind CSS"],
    },
  ];

  return (
    <section id="projects" className="bg-blue-50 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            type={project.type}
            description={project.description}
            tools={project.tools}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
