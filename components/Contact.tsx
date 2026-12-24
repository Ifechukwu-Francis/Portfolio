export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-16 pb-24">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-wider">
        Contact
      </h2>

      <div className="max-w-xl">
        <h3 className="text-2xl font-semibold mb-4">
          Let’s build something useful.
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          I’m currently open to opportunities, collaborations, and interesting
          backend projects. Feel free to reach out.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="mailto:iifechukwufrancis@gmail.com"
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:opacity-90 transition"
          >
            Send Email
          </a>

          <a
            href="https://github.com/Ifechukwu-Francis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}