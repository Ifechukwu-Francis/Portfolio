export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Hey, I’m Ifechukwu Francis.
            <br />
            <span className="text-gray-600 dark:text-gray-300">
              I build reliable backend systems.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
            Backend Engineer focused on building clean APIs, scalable systems,
            and practical solutions using Node.js, TypeScript, and PostgreSQL.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:opacity-90 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Placeholder for profile image */}
        <div className="w-36 h-36 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm shrink-0">
          Photo
        </div>
      </div>
    </section>
  );
}