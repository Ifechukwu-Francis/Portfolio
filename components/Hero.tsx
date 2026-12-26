import Image from "next/image";
export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Hey, I’m Ifechukwu Francis.
            <br />
            <span className="text-gray-600 dark:text-gray-300">
              I'm learning to build backend systems that work.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
            Backend Developer working with Node.js, TypeScript, and PostgreSQL.
            I'm currently deepening my backend knowledge by building real projects
            and improving with every build.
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

        
         
          <Image
              src="/Profile.jpeg"
              alt="Ifechukwu Francis"
              width={224}
              height={224}
              className="w-48 h-48 rounded-full object-cover shrink-0"
            />
      
      </div>
    </section>
  );
}