'use client';

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 space-y-14">

      {/* Career Objective */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-gray-50 p-6 md:p-8 rounded-2xl shadow"
      >
        <h2 className="text-2xl font-semibold mb-3">Career Objective</h2>
        <p className="text-gray-700 leading-relaxed">
          Growth-driven and self-motivated Mechanical Design Engineer seeking a
          challenging role in a reputed organization where I can apply my
          analytical and technical expertise to deliver reliable engineering
          solutions, contribute to organizational growth, and continuously
          enhance my professional knowledge.
        </p>
      </motion.div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-6">Education</h2>

        <div className="space-y-4 border-l-4 border-blue-500 pl-6">
          <div>
            <h3 className="font-semibold text-lg">
              M.Tech (Design) – Pursuing
            </h3>
            <p className="text-gray-600">
              Birla Institute of Technology and Science (BITS), Pilani · 2025
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">
              B.E. Mechanical Engineering
            </h3>
            <p className="text-gray-600">
              YTIET, Mumbai University · 2018–2019 · 6.48 CGPA
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">
              Automotive Service Technician (NSDC Certified)
            </h3>
            <p className="text-gray-600">
              PACE Institute · 2019 · Grade A
            </p>
          </div>
        </div>
      </motion.div>


      {/* Skills */}
       <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "AutoCAD (2D)",
            "SolidWorks (3D & Assembly)",
            "Fusion 360",
            "PV Elite (Basic)",
            "Compress & Pipe Data",
            "ASME Codes",
            "Fabrication Drawings",
            "Excel (Advanced)",
            "Technical Documentation",
            "ANSYS (Basic)",
            "CNC Machining",
            "Material Selection",
            "MATLAB (Basics)",
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}










// 'use client';

// import { motion } from "framer-motion";

// export default function About() {
//   return (
//     <section className="max-w-6xl mx-auto px-6 py-16">
      
//       {/* Header */}
//       {/* <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="mb-12"
//       >
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
//           Avinash A. Patil
//         </h1>
//         <p className="text-xl text-blue-600 font-semibold mt-2">
//           Mechanical Design Engineer
//         </p>
//         <p className="text-gray-600 mt-2">
//           Neral West, Maharashtra · 5+ Years Experience
//         </p>
//       </motion.div> */}

//       {/* Career Objective */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//         className="bg-gray-50 p-6 rounded-2xl shadow mb-12"
//       >
//         <h2 className="text-2xl font-semibold mb-3">Career Objective</h2>
//         <p className="text-gray-700 leading-relaxed">
//           Growth-driven and self-motivated Mechanical Design Engineer seeking a
//           challenging role in a reputed organization where I can apply my
//           analytical and technical expertise to deliver reliable engineering
//           solutions, contribute to organizational growth, and continuously
//           expand my professional knowledge.
//         </p>
//       </motion.div>

//       {/* Skills */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//       >
//         <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>

//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//           {[
//             "AutoCAD (2D)",
//             "SolidWorks (3D & Assembly)",
//             "Fusion 360",
//             "PV Elite (Basic)",
//             "Compress & Pipe Data",
//             "ASME Codes",
//             "Fabrication Drawings",
//             "Excel (Advanced)",
//             "Technical Documentation",
//           ].map((skill, index) => (
//             <div
//               key={index}
//               className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
//             >
//               {skill}
//             </div>
//           ))}
//         </div>
//       </motion.div>
//     </section>
//   );
// }










// export default function About() {
//   return (
//     <div>
//       <h2 className="text-3xl font-bold mb-4">About Me</h2>
//       <p className="mb-4">
//         I am a Mechanical Engineer with strong knowledge in
//         design, manufacturing processes and analysis.
//       </p>

//       <h3 className="text-xl font-semibold">Skills</h3>
//       <ul className="list-disc ml-6 mt-2">
//         <li>AutoCAD</li>
//         <li>SolidWorks</li>
//         <li>ANSYS</li>
//         <li>CNC Machining</li>
//         <li>MATLAB</li>
//       </ul>
//     </div>
//   );
// }
