const technologies = [
  { name: "JavaScript", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300" },
  { name: "TypeScript", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" },
  { name: "Node.js", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" },
  { name: "Fastify", color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200" },
  { name: "PostgreSQL", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300" },
  { name: "React", color: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300" },
  { name: "Next.js", color: "bg-black text-white dark:bg-white dark:text-black" },
  { name: "Git", color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300" },
];

export default function TechStack() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">
        Tech Stack
      </h2>

      <div className="flex flex-wrap gap-3">
        {technologies.map((tech) => (
          <span
            key={tech.name}
            className={`px-4 py-2 rounded-full text-sm font-medium ${tech.color}`}
          >
            {tech.name}
          </span>
        ))}
      </div>
    </section>
  );
}