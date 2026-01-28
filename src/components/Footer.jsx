import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-6 text-center md:text-left">

          {/* Branding */}
          <div>
            <h2 className="text-xl font-semibold text-white">
              Avinash Patil
            </h2>
            <p className="text-sm text-gray-400">
              Mechanical Engineer
            </p>
          </div>

          {/* Navigation Links */}
          {/* <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/projects" className="hover:text-white transition">Projects</Link>
            <Link href="/experience" className="hover:text-white transition">Experience</Link>
            <Link href="/contact" className="hover:text-white transition">Contact</Link>
          </div> */}

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              className="hover:text-white transition"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="mailto:patilavinash076@gmail.com"
              className="hover:text-white transition"
            >
              Email
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6" />

        {/* Bottom */}
        <div className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Unnati Shekate. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

