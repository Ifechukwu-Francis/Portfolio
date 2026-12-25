export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-10">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>© {year} Ifechukwu Francis. All rights reserved.</p>

        <div className="flex gap-6">
          <a
            href="https://github.com/Ifechukwu-Francis"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 dark:hover:text-white transition"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="hover:text-gray-900 dark:hover:text-white transition"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}