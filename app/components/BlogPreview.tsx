const posts = [
  {
    title: "Why motivation fails without systems",
    category: "Efficiency",
  },
  {
    title: "The feedback loop behind every transformation",
    category: "Learning",
  },
  {
    title: "Why most people don’t know where their money goes",
    category: "Security",
  },
  {
    title: "Attraction is not random — it is structured",
    category: "Attraction",
  },
  {
    title: "How to build systems instead of habits",
    category: "Philosophy",
  },
];

export default function BlogPreview() {
  return (
    <section className="py-24 px-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Learn how systems work</h2>
        <p className="text-gray-500 mt-4">
          Understand the mechanics behind performance
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
        {posts.map((post) => (
          <div key={post.title} className="p-6 border rounded-xl">
            <span className="text-xs text-gray-400">
              {post.category}
            </span>

            <h3 className="font-semibold mt-2">{post.title}</h3>

            <button className="mt-4 text-sm underline">
              Read article
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button className="px-6 py-3 border rounded-xl">
          View all articles
        </button>
      </div>
    </section>
  );
}