function CaseStudyCard({ project, problem, solution, result }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-80 text-left bg-white p-6 rounded-xl shadow-md w-72 text-left transform hover:scale-105 hover:shadow-xl transition duration-300">
      <h3 className="text-xl font-semibold mb-3">{project}</h3>
      <p className="text-gray-600 mb-1"><strong>Problem:</strong> {problem}</p>
      <p className="text-gray-700 mb-1"><strong>Solution:</strong> {solution}</p>
      <p className="text-gray-500"><strong>Result:</strong> {result}</p>
    </div>
  );
}

export default CaseStudyCard;
