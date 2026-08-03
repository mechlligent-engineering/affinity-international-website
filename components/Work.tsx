export default function Work() {
  const capabilities = [
    {
      title: "CNC Machining",
      description:
        "Precision turned components, milled components, CNC precision parts, and custom machined components.",
    },
    {
      title: "Metal Castings",
      description:
        "Grey iron, ductile iron, aluminium, and steel castings for industrial applications.",
    },
    {
      title: "Forgings",
      description:
        "Open die, closed die, and precision forged engineering components.",
    },
    {
      title: "Fabrication",
      description:
        "Sheet metal components, laser cutting, structural fabrication, and welded assemblies.",
    },
    {
      title: "Plastic Injection Moulding",
      description:
        "Engineering plastic components, custom plastic parts, and injection moulded products.",
    },
    {
      title: "Assembly",
      description:
        "Mechanical assembly, sub-assembly, component integration, and packaging-ready assembly.",
    },
  ];

  return (
    <section className="work reveal" id="capabilities">
      <div className="container">
        <span className="eyebrow">
          MANUFACTURING CAPABILITIES
        </span>

        <h2>Engineering Solutions Across Multiple Manufacturing Processes</h2>

        <div className="divider"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-md p-8 hover:-translate-y-2 transition-all"
            >
              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}