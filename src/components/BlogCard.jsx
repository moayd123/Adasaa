import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="blog-card d-flex mb-4">
      <div className="content p-4">
        <span className="badge bg-warning text-dark mb-2">{blog.category}</span>

        <h4>{blog.title}</h4>
        <p className="text-muted">{blog.excerpt}</p>

        <Link to={`/blogs/${blog.id}`} className="read-more">
          اقرأ المقال ←
        </Link>
      </div>

      <img src={blog.image} alt={blog.title} />
    </div>
  );
}
