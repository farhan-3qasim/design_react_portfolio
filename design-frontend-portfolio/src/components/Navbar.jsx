import { useState } from "react";
import { 
  AiOutlineHome, 
  AiOutlineUser, 
  AiOutlineFundProjectionScreen, 
  AiOutlineProject, 
  AiOutlineAppstore, 
  AiOutlineFileText, 
  AiOutlineRead, 
  AiOutlineHistory, 
  AiOutlineMail, 
  AiOutlineMenu, 
  AiOutlineClose 
} from "react-icons/ai";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Home", href: "#home", icon: <AiOutlineHome /> },
    { name: "About", href: "#about", icon: <AiOutlineUser /> },
    { name: "Skills", href: "#skills", icon: <AiOutlineFundProjectionScreen /> },
    { name: "How We Work", href: "#how", icon: <AiOutlineProject /> },
    { name: "Our Work", href: "#projects", icon: <AiOutlineAppstore /> },
    { name: "Case Studies", href: "#case", icon: <AiOutlineFileText /> },
    { name: "Learning Goals", href: "#learning", icon: <AiOutlineRead /> },
    { name: "Changelog", href: "#changelog", icon: <AiOutlineHistory /> },
    { name: "Contact", href: "#contact", icon: <AiOutlineMail /> },
  ];

  return (
    <nav className="bg-white shadow-md py-4 px-8 sticky top-0 z-50">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold">MyPortfolio</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex justify-center w-full space-x-12">
          {menuItems.map((item, idx) => (
            <li key={idx} className="flex flex-col items-center transition group cursor-pointer">
              <a href={item.href} className="flex flex-col items-center">
                {/* Icon turns blue on hover */}
                <span className="text-3xl group-hover:text-blue-600 transition">{item.icon}</span>

                {/* Text turns blue + underline on hover */}
                <span className="text-xs mt-1 relative 
                                 group-hover:text-blue-600
                                 after:block after:w-0 after:h-[2px] after:bg-blue-600 
                                 after:transition-all after:duration-300 after:mx-auto 
                                 group-hover:after:w-full">
                  {item.name}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-3xl cursor-pointer" onClick={toggleMenu}>
          {isOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden list-none">
          {menuItems.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2 hover:text-blue-600 transition">
              <span className="text-2xl">{item.icon}</span>
              <a href={item.href} className="text-sm" onClick={() => setIsOpen(false)}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
