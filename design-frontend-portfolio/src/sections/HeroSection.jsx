function HeroSection() {
  return (
    <section  id="home" className="bg-cyan-100 text-center py-32 px-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Welcome to Our Freelancing Portfolio
      </h2>
      <p className="text-lg md:text-xl mb-8">
        We combine creative graphic design with modern frontend development.
      </p>
      <div className="flex justify-center gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition hover:scale-105 transition duration-300">
          View Work
        </button>
        <button  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition hover:scale-105 transition duration-300">
          Contact
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
