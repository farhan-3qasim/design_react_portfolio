function LearningGoals() {
  const goals = [
    {
      person: "Hamad",
      learning: "Improving UI/UX design, logos, and branding for real projects",
    },
    {
      person: "Farhan",
      learning: "Practicing React, component structure, and building reusable code",
    },
  ];

  return (
    <section id="learning" className="bg-green-50 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Learning Goals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {goals.map((goal, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md w-72 text-left"
          >
            <h3 className="text-xl font-semibold mb-2">{goal.person}</h3>
            <p className="text-gray-700">{goal.learning}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LearningGoals;
