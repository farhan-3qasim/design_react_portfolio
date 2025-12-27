function HowWeWork() {
  const steps = [
    "Discuss project idea with client",
    "Hamad creates design (UI/UX, Branding)",
    "Farhan develops frontend using React",
    "Review and final delivery",
  ];

  return (
    <section id="how" className="bg-gray-50 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">How We Work</h2>
      <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md w-64 flex-1"
          >
            <h3 className="text-xl font-semibold mb-2">Step {index + 1}</h3>
            <p className="text-gray-700">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowWeWork;
