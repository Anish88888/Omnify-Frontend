import { Link } from "react-router-dom";

const BlogListPage = ({ blogs }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 py-10 px-4 sm:px-6 lg:px-10 transition-all">
      <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-10 drop-shadow">
        📚 All Blogs
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white border border-indigo-100 hover:border-indigo-300 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
          >
            <Link
              to={`/blogs/${blog.id}`}
              className="hover:text-indigo-600 transition-colors"
            >
              <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
            </Link>

            <p className="text-gray-700 mt-2 text-sm line-clamp-3">
              {blog.content}
            </p>

            <div className="mt-4 flex flex-col sm:flex-row sm:justify-between text-xs text-gray-500">
              <span>📅 {new Date(blog.createdAt).toLocaleDateString()}</span>
              <span>✍️ {blog.author || "Unknown Author"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;
