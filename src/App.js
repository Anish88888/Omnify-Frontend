import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BlogListPage from "./pages/BlogListPage";
import BlogCreatePage from "./pages/BlogCreatePage";
import BlogDetailPage from "./pages/BlogDetailPage";
import BlogEditPage from "./pages/BlogEditPage";
import Header from "./Components/Layout/Header";
import Footer from "./Components/Layout/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem("blogs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  const setAuth = (value) => {
    setIsLoggedIn(value);
    localStorage.setItem("isLoggedIn", value.toString());
  };

  const handleCreateBlog = (newBlog) => {
    const blogWithId = {
      ...newBlog,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      author: "Current User",
    };
    setBlogs([blogWithId, ...blogs]);
  };

  const handleUpdateBlog = (id, updatedBlog) => {
    setBlogs(
      blogs.map((blog) => (blog.id === id ? { ...blog, ...updatedBlog } : blog))
    );
  };

  const handleDeleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog.id !== id));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setAuth} />

        <main className="flex-grow container mx-auto px-4 py-8 pt-24">
          <Routes>
            <Route
              path="/"
              element={isLoggedIn ? <Home /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/login"
              element={
                isLoggedIn ? (
                  <Navigate to="/" replace />
                ) : (
                  <LoginPage setIsLoggedIn={setAuth} />
                )
              }
            />
            <Route
              path="/register"
              element={
                isLoggedIn ? (
                  <Navigate to="/" replace />
                ) : (
                  <RegisterPage setIsLoggedIn={setAuth} />
                )
              }
            />
            <Route path="/blogs" element={<BlogListPage blogs={blogs} />} />
            <Route
              path="/blogs/:id"
              element={
                <BlogDetailPage blogs={blogs} onDelete={handleDeleteBlog} />
              }
            />
            <Route
              path="/blogs/create"
              element={
                isLoggedIn ? (
                  <BlogCreatePage onCreate={handleCreateBlog} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/blogs/:id/edit"
              element={
                isLoggedIn ? (
                  <BlogEditPage blogs={blogs} onUpdate={handleUpdateBlog} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
