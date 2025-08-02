import BlogCreate from "../Components/Blog/BlogCreate";
import { useNavigate } from "react-router-dom";

const BlogCreatePage = ({ onCreate }) => {
  const navigate = useNavigate();

  const handleCreate = (blogData) => {
    onCreate(blogData);
    navigate("/blogs");
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <BlogCreate onCreate={handleCreate} />
      </div>
    </div>
  );
};

export default BlogCreatePage;
