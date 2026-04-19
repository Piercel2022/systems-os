
import LeadForm from "./LeadForm";

const tools = [
  {
    title: "Attraction Score Checker",
    description: "Measure your social & dating feedback loops",
  },
  {
    title: "Glow Up Routine Planner",
    description: "Build a structured appearance improvement system",
  },
  {
    title: "Study Efficiency Audit",
    description: "Detect weaknesses in your learning system",
  },
  {
    title: "Money Leak Checklist",
    description: "Find where your money disappears each month",
  },
  {
    title: "Productivity System Audit",
    description: "Identify bottlenecks in your execution speed",
  },
];

export default function FreeTools() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Free system tools</h2>
        <p className="text-gray-500 mt-4">
          Diagnose your life systems before optimizing them
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
        {tools.map((tool) => (
          <div key={tool.title} className="p-6 bg-white border rounded-xl">
            <h3 className="font-semibold">{tool.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{tool.description}</p>

            <button className="mt-4 text-sm underline">
              Launch tool
            </button>
          </div>
        ))}
        <div className="mt-16">
          <LeadForm />
         </div>
      </div>

      <div className="text-center mt-12">
        <button className="px-6 py-3 bg-black text-white rounded-xl">
          Access all tools
        </button>
      </div>
    </section>
  );
}