import { useParams, useNavigate } from "react-router-dom";
import BlogEdit from "../Components/Blog/BlogEdit";

const BlogEditPage = ({ blogs, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find((blog) => blog.id === Number(id));

  if (!blog) return <div>Blog not found</div>;

  const handleUpdate = (updatedBlog) => {
    onUpdate(blog.id, updatedBlog);
    navigate(`/blogs/${blog.id}`);
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <BlogEdit blog={blog} onUpdate={handleUpdate} />
      </div>
    </div>
  );
};

export default BlogEditPage;
