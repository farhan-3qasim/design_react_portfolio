import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

function ProfileCard({ 
  name, 
  role, 
  skills, 
  profilePic, 
  linkedin, 
  instagram, 
  github, 
  education, 
  volunteering,
  bio
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-80 text-left transform hover:scale-105 hover:shadow-xl transition duration-300">
      <img 
        src={profilePic} 
        alt={name} 
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center mb-1">{name}</h3>
      <p className="text-gray-600 text-center mb-3">{role}</p>
      {bio && <p className="text-gray-700 mb-3">{bio}</p>}
      {education && <p className="text-gray-500 mb-3"><strong>Education:</strong> {education}</p>}
      {volunteering && <p className="text-gray-500 mb-3"><strong>Volunteering:</strong> {volunteering}</p>}

      <p className="text-gray-700 mb-2"><strong>Skills:</strong> {skills.join(", ")}</p>

      <div className="flex justify-center gap-4 mt-3 text-2xl">
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 transition">
            <FaLinkedin />
          </a>
        )}
        {instagram && (
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-700 transition">
            <FaInstagram />
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-900 transition">
            <FaGithub />
          </a>
        )}
      </div>
    </div>
  );
}

export default ProfileCard;
