import {
  FaEdit,
  FaTrash,
  FaHeart,
  FaRegHeart,
  FaComment,
  FaTag,
  FaArrowLeft,
} from "react-icons/fa";
import { MdCategory, MdDateRange } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

const BlogDetail = ({ blog, isAuthor, onDelete, onLike }) => {
  const navigate = useNavigate();

  // Color schemes based on category
  const colorSchemes = {
    lifestyle: {
      bg: "bg-pink-50",
      text: "text-pink-800",
      border: "border-pink-200",
      button: "bg-pink-500 hover:bg-pink-600",
    },
    technology: {
      bg: "bg-blue-50",
      text: "text-blue-800",
      border: "border-blue-200",
      button: "bg-blue-500 hover:bg-blue-600",
    },
    travel: {
      bg: "bg-green-50",
      text: "text-green-800",
      border: "border-green-200",
      button: "bg-green-500 hover:bg-green-600",
    },
    food: {
      bg: "bg-red-50",
      text: "text-red-800",
      border: "border-red-200",
      button: "bg-red-500 hover:bg-red-600",
    },
    health: {
      bg: "bg-purple-50",
      text: "text-purple-800",
      border: "border-purple-200",
      button: "bg-purple-500 hover:bg-purple-600",
    },
    fashion: {
      bg: "bg-yellow-50",
      text: "text-yellow-800",
      border: "border-yellow-200",
      button: "bg-yellow-500 hover:bg-yellow-600",
    },
  };

  const currentColor = colorSchemes[blog.category] || colorSchemes.lifestyle;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      onDelete(blog.id);
      navigate("/blogs");
    }
  };

  return (
    <div
      className={`min-h-screen ${currentColor.bg} py-8 px-4 sm:px-6 lg:px-8`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/blogs"
          className={`flex items-center ${currentColor.text} hover:underline mb-6`}
        >
          <FaArrowLeft className="mr-2" />
          Back to all blogs
        </Link>

        {/* Main Content Card */}
        <div
          className={`bg-white rounded-xl shadow-xl overflow-hidden ${currentColor.border} border-2`}
        >
          {/* Featured Image */}
          {blog.imageUrl && (
            <div className="h-64 md:h-80 w-full overflow-hidden">
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            {/* Header with Title and Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <h1
                className={`text-3xl font-bold ${currentColor.text} mb-4 md:mb-0`}
              >
                {blog.title}
              </h1>
              {isAuthor && (
                <div className="flex space-x-3">
                  <Link
                    to={`/blogs/${blog.id}/edit`}
                    className={`flex items-center px-4 py-2 rounded-lg ${currentColor.button} text-white hover:opacity-90 transition`}
                  >
                    <FaEdit className="mr-2" /> Edit
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    <FaTrash className="mr-2" /> Delete
                  </button>
                </div>
              )}
            </div>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className={`flex items-center ${currentColor.text}`}>
                <MdCategory className="mr-2" />
                <span className="capitalize">{blog.category}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <MdDateRange className="mr-2" />
                <span>
                  {new Date(blog.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center text-gray-600">
                <span>By {blog.author || "Anonymous"}</span>
              </div>
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                <FaTag className={`mt-1 ${currentColor.text}`} />
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`text-sm px-3 py-1 rounded-full ${currentColor.bg} ${currentColor.text}`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="prose max-w-none text-gray-700 mb-8">
              {blog.content.split("\n").map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Engagement Section */}
            <div className="flex flex-wrap items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex space-x-6 mb-4 md:mb-0">
                <button
                  onClick={() => onLike(blog.id)}
                  className="flex items-center space-x-2"
                >
                  {blog.isLiked ? (
                    <FaHeart className="text-red-500 text-xl" />
                  ) : (
                    <FaRegHeart className="text-gray-500 hover:text-red-500 text-xl transition" />
                  )}
                  <span>{blog.likes || 0} likes</span>
                </button>
                <div className="flex items-center space-x-2">
                  <FaComment className="text-gray-500 text-xl" />
                  <span>{blog.comments?.length || 0} comments</span>
                </div>
              </div>

              <div className="text-sm text-gray-500">
                {blog.views || 0} views
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section (Placeholder) */}
        <div
          className={`mt-8 bg-white rounded-xl shadow-xl p-6 ${currentColor.border} border-2`}
        >
          <h3 className={`text-xl font-bold mb-4 ${currentColor.text}`}>
            Comments
          </h3>
          <div className="text-center py-8 text-gray-500">
            <p>No comments yet. Be the first to comment!</p>
          </div>
          <div className="mt-4">
            <textarea
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Add your comment..."
              rows="3"
            />
            <button
              className={`mt-2 px-4 py-2 rounded-lg ${currentColor.button} text-white`}
            >
              Post Comment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
