export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-wider">
        About
      </h2>

      <div className="max-w-2xl">
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          I’m a Backend Engineer passionate about building reliable APIs and
          scalable systems. I enjoy working with Node.js, TypeScript, and
          PostgreSQL to create clean and maintainable backend solutions.
        </p>

        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I’m currently focused on improving my skills in system design,
          authentication, database design, and API development. I’m also
          learning Rust to deepen my understanding of systems programming.
        </p>
      </div>
    </section>
  );
}