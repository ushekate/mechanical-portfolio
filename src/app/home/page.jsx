'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import NameTypewriter from "@/components/NameTypewriter";

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center -pt-50 px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Hi, I’m 
            <NameTypewriter />
            {/* <span className="text-blue-600">Avinash Patil</span> */}
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
            Mechanical Engineer 
          </h2>

          <p className="text-gray-600 mb-6 text-lg">
            I build modern, responsive web applications using
            <span className="font-medium"> React, Next.js, MongoDB & APIs</span>.
            Passionate about problem-solving, automation, and creating
            real-world digital solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow transition"
            >
              📄 Download Resume
            </a>

            <a
              href="/contact"
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg transition"
            >
              💼 Hire Me
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 rounded-full overflow-hidden shadow-xl hover:scale-105 transition">
            <Image
              src="/images/profile2.jpg"
              alt="Profile Picture"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 800px) 70vw, 35vw"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}



