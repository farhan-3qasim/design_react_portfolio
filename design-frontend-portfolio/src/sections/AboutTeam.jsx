import ProfileCard from "../components/ProfileCard";

function AboutTeam() {
  const teamMembers = [
    {
      name: "Muhammad Hamad Khan",
      role: "Graphic Designer",
      skills: ["UI Design", "Logo Design", "Branding"],
      profilePic: "/src/assets/hamad.jpeg",
      linkedin: "https://www.linkedin.com/in/hamad-khan-454326356/",
      instagram: "https://www.instagram.com/hamadkhanbj693?igsh=MWpzMGR3M2JtaGRhZQ==",
      github: "https://github.com/HamadKhan11-coder",
      education: "BSSE 3rd Semester, Islamia College University Peshawar",
      volunteering: "Member of Software Synergy Club & Solution, Sociapi Society",
      bio: "Passionate about creating beautiful and functional designs."
    },
    {
      name: "Farhan Ullah",
      role: "Frontend React Developer",
      skills: ["React", "HTML", "CSS", "JavaScript"],
      profilePic: "/src/assets/mypic.jpg",
      linkedin: "https://www.linkedin.com/in/farhan-ullah-441a85335/",
      instagram: "https://www.instagram.com/frhaan__3/",
      github: "https://github.com/farhan-3qasim",
      education: "BSSE 3rd Semester, Islamia College University Peshawar",
      volunteering: "Member of Software Synergy Club & Solution, Sociapi Society",
      bio: "I love building responsive and interactive web applications."
    },
  ];

  return (
    <section id="about" className="bg-white py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">About Our Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {teamMembers.map((member, index) => (
          <ProfileCard
            key={index}
            {...member}
          />
        ))}
      </div>
    </section>
  );
}

export default AboutTeam;
