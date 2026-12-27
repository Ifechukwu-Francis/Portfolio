const projects = [
  {
    title: "Task API",
    description:
      "A RESTful Task Management API with user authentication, project management, and task tracking. Features JWT protection, password hashing, and clean modular architecture.",
    tech: ["Fastify", "TypeScript", "PostgreSQL", "JWT", "bcrypt"],
    status: "Completed",
    links: {
      github: "https://github.com/Ifechukwu-Francis/task-api",
      live: "",
    },
    highlights: [
      "JWT Authentication",
      "Protected Routes",
      "CRUD for Projects & Tasks",
      "Modular Route Structure",
    ],
  },
  {
    title: "smartlink-bot",
    description:
      "An automated Telegram bot that bridges Paystack payment webhooks with PostgreSQL transaction tracking and a modular router-integration layer designed for MikroTik RouterOS, currently tested in dry-run mode to sell and dispense Starlink Wi-Fi vouchers with zero manual intervention.",
    tech: ["Python", "Flask", "PostgreSQL", "Paystack API", "python-telegram-bot", "ZeroTier"],
    status: "In Progress",
    links: {
      github: "https://github.com/Ifechukwu-Francis/smartlink-bot", 
      live: "",
    },
    highlights: [
      "Paystack Webhook Verification",
      "Automated Voucher Dispensing",
      "Modular Router Integration",
      "PostgreSQL Transaction Tracking",
    ],
  },
  {
    title: "OSI Model Learning Platform",
    description:
      "A full-stack interactive platform for exploring the OSI layers, animating PDU encapsulation and decapsulation in 3D, taking multiple-choice and drag-and-drop quizzes, and managing educational content through an authenticated admin dashboard.",
    tech: ["React 19", "Vite", "Three.js", "GSAP", "Node.js", "Express.js", "SQLite3", "JWT"],
    status: "In Progress",
    links: {
      githubFrontend: "https://github.com/Ifechukwu-Francis/osi-simulation", 
      githubBackend: "https://github.com/Ifechukwu-Francis/osi-backend-",   
      live: "https://osi-simulation-xi.vercel.app/",
    },
    highlights: [
      "3D PDU Encapsulation Animations",
      "Multiple-Choice & Drag-and-Drop Quizzes",
      "JWT-Protected Admin Dashboard",
      "RESTful API & FAQ Management",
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
            className="group border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-300"
          >
            {/* Title + Status */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    project.status === "Completed"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    GitHub →
                  </a>
                )}
                {project.links.githubFrontend && (
                  <a
                    href={project.links.githubFrontend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Frontend →
                  </a>
                )}
                {project.links.githubBackend && (
                  <a
                    href={project.links.githubBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Backend →
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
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
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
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