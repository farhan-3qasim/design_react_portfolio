function ContactSection() {
  return (
    <section id="contact" className="bg-cyan-100 py-20 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact Us</h2>
      <p className="mb-2 text-gray-700">Email: contact@example.com</p>
      <p className="mb-2 text-gray-700">Phone: +123 456 7890</p>
    
      <p className="flex justify-center gap-4">
        <a href="#" className="hover:text-blue-600 transition">
          LinkedIn
        </a>
        <a href="#" className="hover:text-pink-500 transition">
          Instagram
        </a>
        <a href="#" className="hover:text-blue-400 transition">
          Twitter
        </a>
      </p>
    </section>
  );
}

export default ContactSection;
