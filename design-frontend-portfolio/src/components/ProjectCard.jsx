function ProjectCard({ title, type, description, tools }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-72 text-left bg-white p-6 rounded-xl shadow-md w-72 text-left transform hover:scale-105 hover:shadow-xl transition duration-300">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-1"><strong>Type:</strong> {type}</p>
      <p className="text-gray-700 mb-2">{description}</p>
      <p className="text-gray-500 text-sm">
        <strong>Tools:</strong> {tools.join(", ")}
      </p>
    </div>
  );
}

export default ProjectCard;
