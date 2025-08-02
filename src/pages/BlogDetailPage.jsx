import { useParams, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const BlogDetailPage = ({ blogs, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find((blog) => blog.id === Number(id));

  if (!blog) return <div>Blog not found</div>;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      onDelete(blog.id);
      navigate("/blogs");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-bold">{blog.title}</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => navigate(`/blogs/${blog.id}/edit`)}
              className="text-blue-600 hover:text-blue-800"
            >
              <FaEdit size={20} />
            </button>
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800"
            >
              <FaTrash size={20} />
            </button>
          </div>
        </div>
        <p className="text-gray-700 whitespace-pre-line">{blog.content}</p>
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Posted on: {new Date(blog.createdAt).toLocaleString()}
          </p>
          <p className="text-sm text-gray-500">Author: {blog.author}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
