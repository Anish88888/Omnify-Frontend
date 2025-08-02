import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaHeart, FaRegHeart, FaEye } from "react-icons/fa";
import { MdCategory } from "react-icons/md";

const BlogCard = ({ blog, isAuthor, onDelete, onLike }) => {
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

  return (
    <div
      className={`rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${currentColor.bg} ${currentColor.border} border-2`}
    >
      {/* Blog Image */}
      {blog.imageUrl && (
        <div className="h-48 w-full overflow-hidden">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}

      <div className="p-4 sm:p-6">
        {/* Category Badge */}
        <div className="flex justify-between items-start mb-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${currentColor.button} text-white`}
          >
            <MdCategory className="mr-1 text-base sm:text-lg" />
            {blog.category.charAt(0).toUpperCase() + blog.category.slice(1)}
          </span>
          {isAuthor && (
            <div className="flex space-x-2">
              <Link
                to={`/blogs/${blog.id}/edit`}
                className={`p-2 rounded-full ${currentColor.bg} hover:bg-opacity-70 transition`}
                title="Edit"
              >
                <FaEdit className={`${currentColor.text} text-base`} />
              </Link>
              <button
                onClick={() => onDelete(blog.id)}
                className={`p-2 rounded-full ${currentColor.bg} hover:bg-opacity-70 transition`}
                title="Delete"
              >
                <FaTrash className={`${currentColor.text} text-base`} />
              </button>
            </div>
          )}
        </div>

        {/* Blog Title */}
        <Link to={`/blogs/${blog.id}`} className="block">
          <h3
            className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 hover:underline ${currentColor.text}`}
          >
            {blog.title}
          </h3>
        </Link>

        {/* Content Preview */}
        <p className="text-sm sm:text-base text-gray-600 mb-4 line-clamp-3">
          {blog.content}
        </p>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.map((tag, index) => (
              <span
                key={index}
                className={`text-xs sm:text-sm px-2 py-1 rounded-full ${currentColor.bg} ${currentColor.text}`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t border-gray-200 text-sm">
          <div className="flex items-center space-x-4 mb-3 sm:mb-0">
            <button
              onClick={() => onLike(blog.id)}
              className="flex items-center space-x-1"
            >
              {blog.isLiked ? (
                <FaHeart className="text-red-500 text-base" />
              ) : (
                <FaRegHeart className="text-gray-400 hover:text-red-500 text-base" />
              )}
              <span className="text-gray-600">{blog.likes || 0}</span>
            </button>
            <div className="flex items-center space-x-1">
              <FaEye className="text-gray-400 text-base" />
              <span className="text-gray-600">{blog.views || 0}</span>
            </div>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="text-gray-500 text-sm">
              By {blog.author || "Anonymous"}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(blog.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Read More Button */}
        <Link
          to={`/blogs/${blog.id}`}
          className={`mt-4 inline-block w-full sm:w-auto text-center px-4 py-2 rounded-lg ${currentColor.button} text-white font-medium transition hover:opacity-90 text-sm sm:text-base`}
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
