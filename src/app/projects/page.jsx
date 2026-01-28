export default function Projects() {
  const projects = [
    {
      title: "Hydraulic Lift System",
      desc: "Designed and analyzed a hydraulic lifting mechanism.",
    },
    {
      title: "IC Engine Performance Analysis",
      desc: "Tested engine efficiency and fuel consumption.",
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <div key={i} className="border p-4 rounded shadow">
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
