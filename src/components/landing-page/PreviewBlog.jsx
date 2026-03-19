const blogPost = [
  {
    title: "Why Every Business Needs Structure",
    category: "Business Strategy",
    date: "March 2026",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
  },
  {
    title: "Leadership Principles for Entrepreneurs",
    category: "Leadership",
    date: "February 2026",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    title: "Scaling a Startup with Systems",
    category: "Systems & Operations",
    date: "January 2026",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
];

export const PreviewBlog = () => {
  return (
    <section className="mt-50 py-20 text-center">
      <h2 className="text-4xl font-semibold mb-12 text-white">
        Insights & Articles
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {blogPost.map((post, index) => (
          <div key={index} className="bg-[#4b7a74] rounded-xl overflow-hidden">
            <img src={post.image} alt="" className="w-full h-60 object-cover" />

            <div className="p-6 text-left">
              <p className="text-gray-300 text-sm mb-2">
                {post.category} • {post.date}
              </p>

              <h3 className="text-xl font-semibold text-white">{post.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <a href="/blog">
        <button className="mt-10 btn-medium font-semibold">Visit Blog</button>
      </a>
    </section>
  );
};
