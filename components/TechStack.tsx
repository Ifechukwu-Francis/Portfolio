import {
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiFastify,
  SiPostgresql,
  SiReact,
  SiNextdotjs,
  SiGit,
} from "react-icons/si";

const techStack = [
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "Fastify", icon: SiFastify, color: "text-white" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-300" },
  { name: "React", icon: SiReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Git", icon: SiGit, color: "text-orange-500" },
];

export default function TechStack() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">
        Tech Stack
      </h2>

     <div className="flex flex-wrap gap-3">
  {techStack.map((tech) => {
    const Icon = tech.icon;
    return (
      <span
        key={tech.name}
        className="flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-gray-200"
      >
        <Icon className={`text-base ${tech.color}`} />
        {tech.name}
      </span>
    );
  })}
</div>
    </section>
  );
}