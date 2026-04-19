const drivers = [
  { title: "Attraction", desc: "How others perceive you" },
  { title: "Beauty", desc: "How you present yourself" },
  { title: "Learning", desc: "How you improve your intelligence" },
  { title: "Security", desc: "How you protect your future" },
  { title: "Efficiency", desc: "How fast you execute" },
];

export default function Drivers() {
  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center">
        The 5 systems behind every outcome
      </h2>

      <div className="grid md:grid-cols-5 gap-6 mt-12 max-w-6xl mx-auto">
        {drivers.map((d) => (
          <div key={d.title} className="p-6 border rounded-xl text-center">
            <h3 className="font-bold">{d.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{d.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}