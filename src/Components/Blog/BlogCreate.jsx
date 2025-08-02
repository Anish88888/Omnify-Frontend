import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaImage, FaTags, FaSpinner } from "react-icons/fa";
import { motion } from "framer-motion";

const BlogCreate = ({ onCreate }) => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    imageUrl: "",
    tags: "",
    category: "general",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const categories = ["general", "tech", "travel", "food", "life", "health"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) return setError("Title is required");
    if (formData.title.length > 100)
      return setError("Title must be less than 100 characters");
    if (!formData.content.trim()) return setError("Content is required");
    if (formData.content.length < 20)
      return setError("Content must be at least 100 characters");

    setIsSubmitting(true);

    setTimeout(() => {
      const newBlog = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        tags: formData.tags.split(",").map((tag) => tag.trim()),
      };

      onCreate(newBlog);
      navigate("/blogs");
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto p-6 rounded-2xl shadow-xl bg-gradient-to-br from-blue-50 to-purple-50"
    >
      <motion.h2
        className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Create New Blog Post
      </motion.h2>

      {error && (
        <motion.div
          className="p-3 mb-4 text-red-600 bg-red-50 rounded-lg border border-red-200"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title*
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border-2 border-purple-100 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="Enter your blog title"
              maxLength={100}
            />
            <div className="text-xs text-gray-500 mt-1">
              {formData.title.length}/100 characters
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content*
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="6"
              className="w-full p-3 border-2 border-purple-100 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="Write your amazing content here..."
              minLength={20}
            />
            <div className="text-xs text-gray-500 mt-1">
              {formData.content.length}/20 characters (minimum 20)
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Featured Image
            </label>
            <label className="flex items-center justify-center p-4 border-2 border-dashed border-purple-200 rounded-lg cursor-pointer hover:bg-purple-50 transition-colors">
              {formData.imageUrl ? (
                <div className="flex flex-col items-center">
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    className="h-24 w-auto mb-2 rounded"
                  />
                  <span className="text-sm text-purple-600 font-medium flex items-center">
                    <FaImage className="mr-2" />
                    Change Image
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <FaImage className="text-3xl text-purple-400 mb-2" />
                  <span className="text-sm text-purple-600 font-medium">
                    Click to upload image
                  </span>
                </div>
              )}
              <input
                type="file"
                onChange={handleImageUpload}
                className="hidden"
                accept="image/*"
              />
            </label>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tags
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaTags className="text-purple-400" />
                </div>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="w-full pl-10 p-3 border-2 border-purple-100 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="technology, webdev, react"
                />
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Separate tags with commas
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border-2 border-purple-100 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all appearance-none bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="capitalize">
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-end gap-3 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button
              type="button"
              onClick={() => navigate("/blogs")}
              className="px-6 py-2.5 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-lg font-medium text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center"
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  Publishing...
                </>
              ) : (
                "Publish Post"
              )}
            </button>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
};

export default BlogCreate;
