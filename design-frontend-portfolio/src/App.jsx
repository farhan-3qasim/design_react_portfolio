import Navbar from "./components/Navbar"
import HeroSection from "./sections/HeroSection"
import AboutTeam from "./sections/AboutTeam"
import SkillsSection from "./sections/SkillsSection"
import HowWeWork from "./sections/HowWeWork"
import ProjectsSection from "./sections/ProjectsSection"
import CaseStudiesSection from "./sections/CaseStudiesSection"
import LearningGoals from "./sections/LearningGoals"
import Changelog from "./sections/Changelog"
import ContactSection from "./sections/ContactSection"
import Footer from "./components/Footer"

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutTeam />
      <SkillsSection />
      <HowWeWork />
      <ProjectsSection />
      <CaseStudiesSection />
      <LearningGoals />
      <Changelog />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
