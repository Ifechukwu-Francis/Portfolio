export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-wider">
        About
      </h2>

      <div className="max-w-2xl">
        <p className="text-lg font-normal text-gray-700 dark:text-gray-400 leading-relaxed mb-6">
          <span className="font-semibold text-gray-900 dark:text-white">
             I'm a Backend Developer working mainly with Node.js, TypeScript, and PostgreSQL.
          </span>{" "}
          My knowledge is still growing, and I'm currently focused on deepening my backend engineering skills and 
          gaining more hands-on experience by building real projects.
        </p>

        <p className="text-lg font-normal text-gray-700 dark:text-gray-400 leading-relaxed mb-6">
          I'm self-driven and curious, and I enjoy researching how things work and solving problems step by step. 
          I'm eager to learn, open to feedback, and excited to grow by working with and learning from other developers.
        </p>

        <p className="text-lg font-normal text-gray-700 dark:text-gray-400 leading-relaxed">
          On the side, I'm learning Rust out of curiosity. It's separate from 
          my main backend stack for now, but I'm interested 
          in exploring it more in the future.
        </p>
      </div>
    </section>
  );
}