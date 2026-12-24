const projects = [
  {
    title: "Task API",
    description:
      "A RESTful Task Management API with JWT authentication, project & task management, and protected routes. Built with Fastify, TypeScript, and PostgreSQL.",
    tech: ["Fastify", "TypeScript", "PostgreSQL", "JWT", "bcrypt"],
    github: "https://github.com/Ifechukwu-Francis/task-api",
    // live: "", // You can add a live demo link later
  },
  // You can add more projects later
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-wider">
        Featured Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-gray-400 dark:hover:border-gray-600 transition"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-sm">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:underline"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}