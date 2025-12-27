function SkillsSection() {
  const designSkills = ["UI Design", "Logo Design", "Branding", "Canva"];
  const devSkills = ["React", "HTML", "CSS", "JavaScript", "Git & GitHub"];

  return (
    <section id="skills" className="bg-green-50 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-items-center">
        <div>
          <h3 className="text-xl font-semibold mb-4">Hamad – Design Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {designSkills.map((skill, index) => (
              <span
                key={index}
                className="bg-green-200 px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Farhan – Development Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {devSkills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-200 px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
