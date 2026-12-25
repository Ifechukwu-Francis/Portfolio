const projects = [
  {
    title: "Task API",
    description:
      "A RESTful Task Management API with user authentication, project management, and task tracking. Features JWT protection, password hashing, and clean modular architecture.",
    tech: ["Fastify", "TypeScript", "PostgreSQL", "JWT", "bcrypt"],
    github: "https://github.com/Ifechukwu-Francis/task-api",
    highlights: [
      "JWT Authentication",
      "Protected Routes",
      "CRUD for Projects & Tasks",
      "Modular Route Structure",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-10 uppercase tracking-wider">
        Featured Projects
      </h2>

      <div className="grid gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <h3 className="text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
              >
                View on GitHub →
              </a>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 max-w-3xl">
              {project.description}
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}