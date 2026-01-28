'use client';

import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      {/* Professional Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-700 leading-relaxed">
          Mechanical Design Engineer with over <strong>5 years of experience</strong> in
          the design and fabrication of <strong>static equipment</strong> such as
          Pressure Vessels, Heat Exchangers, Reactors, Columns, Storage Tanks,
          Autoclaves, and Filters, as well as manufacturing exposure to
          <strong> rotating equipment</strong> including mechanical seals and shafts.
          Proficient in ASME codes, design calculations, fabrication drawings,
          and cross-functional collaboration with vendors and clients.
        </p>
      </motion.div>

      {/* Experience Timeline */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold mb-6">Professional Experience</h2>

        <div className="space-y-6 border-l-2 border-blue-500 pl-6">

          {/* Experience 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold">
              Design Engineer – Nano-Mag Technologies Pvt. Ltd.
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Dec 2023 – Present | Thane
            </p>
            <ul className="list-disc ml-5 text-gray-700 space-y-1">
              <li>Design and calculation of static equipment as per ASME Section VIII</li>
              <li>Thickness, nozzle load, wind & seismic analysis</li>
              <li>Fabrication & GA drawings, BOM preparation</li>
              <li>Material selection based on corrosion and process conditions</li>
              <li>Vendor drawing review and client coordination</li>
            </ul>
          </motion.div>

          {/* Experience 2 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold">
              Design Engineer – Chem Seal Engineering Pvt. Ltd.
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Apr 2019 – Dec 2023 | Mumbai
            </p>
            <ul className="list-disc ml-5 text-gray-700 space-y-1">
              <li>Design of mechanical seals (cartridge, bellow, spring seals)</li>
              <li>Client-specific seal design for pumps and compressors</li>
              <li>Preparation of manufacturing drawings & BOQ</li>
              <li>Technical documentation and testing reports</li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

