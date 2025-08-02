import { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import Pagination from "../Pagination";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const BlogList = ({ blogs, isAuthor, onDelete, onLike }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [blogsPerPage] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "all",
    "lifestyle",
    "technology",
    "travel",
    "food",
    "health",
    "fashion",
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === "all" || blog.category === selectedCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  const colorSchemes = {
    lifestyle: "bg-pink-200 text-pink-900 border-pink-400",
    technology: "bg-blue-200 text-blue-900 border-blue-400",
    travel: "bg-green-200 text-green-900 border-green-400",
    food: "bg-red-200 text-red-900 border-red-400",
    health: "bg-purple-200 text-purple-900 border-purple-400",
    fashion: "bg-yellow-200 text-yellow-900 border-yellow-400",
    all: "bg-gray-200 text-gray-800 border-gray-300",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-blue-50 to-pink-50 py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo-800">
            {selectedCategory === "all"
              ? "All Blog Posts"
              : `${
                  selectedCategory.charAt(0).toUpperCase() +
                  selectedCategory.slice(1)
                } Posts`}
            <span className="ml-2 text-base sm:text-lg font-medium text-gray-600">
              ({filteredBlogs.length})
            </span>
          </h1>

          {isAuthor && (
            <Link
              to="/blogs/create"
              className="inline-flex items-center px-4 py-2 text-sm sm:text-base bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-600 transition shadow-md"
            >
              <FaPlus className="mr-2" />
              Create New Post
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:justify-between md:items-end">
          {/* Category Filter */}
          <div className="w-full md:w-auto">
            <label className="block text-sm sm:text-base font-semibold text-gray-700 mb-2">
              Filter by Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 text-sm sm:text-base rounded-full font-medium border transition duration-200 ${
                    selectedCategory === category
                      ? `${colorSchemes[category]} shadow-sm`
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="w-full md:w-1/2">
            <label className="block text-sm sm:text-base font-semibold text-gray-700 mb-2">
              Search Posts
            </label>
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border-2 border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Blog Cards */}
        {currentBlogs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  isAuthor={isAuthor}
                  onDelete={onDelete}
                  onLike={onLike}
                />
              ))}
            </div>

            {/* Pagination */}
            {filteredBlogs.length > blogsPerPage && (
              <div className="mt-10">
                <Pagination
                  itemsPerPage={blogsPerPage}
                  totalItems={filteredBlogs.length}
                  paginate={paginate}
                  currentPage={currentPage}
                />
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center mt-10">
            <h3 className="text-lg sm:text-xl font-bold text-red-600 mb-2">
              No blog posts found
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              {searchTerm
                ? "Try a different search term."
                : selectedCategory !== "all"
                ? `No posts in "${selectedCategory}" category.`
                : "Create your first blog post!"}
            </p>
            {isAuthor && (
              <Link
                to="/blogs/create"
                className="mt-5 inline-flex items-center px-4 py-2 text-sm sm:text-base bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
              >
                <FaPlus className="mr-2" />
                Create New Post
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogList;
