function Changelog() {
  const versions = [
    { version: "v0.1", description: "Created React project and cleaned boilerplate" },
    { version: "v0.2", description: "Added Navbar and Hero Section" },
    { version: "v0.3", description: "Added About Team and ProfileCard" },
    { version: "v0.4", description: "Added Skills Section" },
    { version: "v0.5", description: "Added How We Work Section" },
    { version: "v0.6", description: "Added Projects Section" },
    { version: "v0.7", description: "Added Case Studies Section" },
    { version: "v0.8", description: "Added Learning Goals Section" },
  ];

  return (
    <section id="changelog" className="bg-gray-50 py-20 px-4 text-center ">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Project Changelog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
        {versions.map((v, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-md w-72 text-left"
          >
            <p className="text-blue-600 font-semibold mb-1">{v.version}</p>
            <p className="text-gray-700">{v.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Changelog;
