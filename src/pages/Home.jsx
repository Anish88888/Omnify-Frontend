import { Link, useNavigate } from "react-router-dom";
import { FaPenAlt, FaSearch, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Home = ({ isLoggedIn }) => {
  const navigate = useNavigate();

  const handleCreateClick = () => {
    if (isLoggedIn) {
      navigate("/blogs/create");
    } else {
      navigate("/login", { state: { from: "/blogs/create" } });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-indigo-50 to-purple-50 py-12 px-4 pt-10 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto "
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Hero Section */}
        <motion.div className="text-center pt-20 mb-20" variants={itemVariants}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl pt-15 font-bold text-gray-800 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Welcome to Omnify Blog
          </h1>
          <motion.p
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Share your stories, explore new ideas, and connect with a community
            of passionate writers and readers.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            variants={itemVariants}
          >
            <Link
              to="/blogs"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <FaSearch />
              Explore Blogs
              <FaArrowRight />
            </Link>
            <button
              onClick={handleCreateClick}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              type="button"
            >
              <FaPenAlt />
              Start Writing
            </button>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
        >
          {[
            {
              title: "Create Beautiful Blogs",
              description:
                "Easy-to-use editor with rich formatting options to make your posts stand out.",
              icon: "🖋️",
              color: "from-purple-500 to-indigo-500",
            },
            {
              title: "Engage with Community",
              description:
                "Like, comment, and share your thoughts with other readers and writers.",
              icon: "💬",
              color: "from-blue-500 to-cyan-500",
            },
            {
              title: "Discover New Ideas",
              description:
                "Find content tailored to your interests with our smart recommendation system.",
              icon: "🔍",
              color: "from-emerald-500 to-teal-500",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all border-l-4 border-transparent hover:border-indigo-500"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div
                className={`text-4xl mb-4 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial Section */}
        <motion.div
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white"
          variants={itemVariants}
        >
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl italic mb-4">
              "BlogVerse transformed my writing experience. The intuitive
              interface and engaged community helped me grow my audience beyond
              what I thought possible."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold">
                AK
              </div>
              <div>
                <p className="font-bold">Anish Kumar</p>
                <p className="text-indigo-200">Tech Blogger</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
