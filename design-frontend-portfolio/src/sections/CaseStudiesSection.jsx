import CaseStudyCard from "../components/CaseStudyCard";

function CaseStudiesSection() {
  const caseStudies = [
    {
      project: "Portfolio Landing Page",
      problem: "No online presence for practice projects",
      solution: "Created a simple React landing page",
      result: "Organized portfolio to showcase skills",
    },
    {
      project: "Brand Logo Design",
      problem: "Client needed a unique logo",
      solution: "Designed logo concepts in Figma",
      result: "Client received 3 professional options",
    },
  ];

  return (
    <section id="case" className="bg-gray-100 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Mini Case Studies</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {caseStudies.map((caseStudy, index) => (
          <CaseStudyCard
            key={index}
            project={caseStudy.project}
            problem={caseStudy.problem}
            solution={caseStudy.solution}
            result={caseStudy.result}
          />
        ))}
      </div>
    </section>
  );
}

export default CaseStudiesSection;
