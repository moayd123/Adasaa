import { useParams, useNavigate } from "react-router-dom";
import blogsData from "../data/blogs.json";
import { useEffect } from "react";
import {
  FaClock,
  FaCalendarAlt,
  FaChevronRight,
  FaQuoteRight,
  FaTag,
  FaUserCircle,
} from "react-icons/fa";

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // blogsData
  const blog = blogsData.find((b) => b.slug === slug);

  // up
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // no thing
  if (!blog) {
    return (
      <div className="bg-black text-white vh-100 d-flex align-items-center justify-content-center flex-column">
        <h2 className="mb-4">المقال غير موجود</h2>
        <button
          className="btn btn-warning rounded-pill px-4"
          onClick={() => navigate("/blogs")}
        >
          العودة للمقالات
        </button>
      </div>
    );
  }

  return (
    <div
      className="bg-black text-white min-vh-100"
      dir="rtl"
      style={{ fontFamily: "sans-serif" }}
    >
      {/* hedr img  title*/}
      <section
        className="position-relative text-center py-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.85)), url(${blog.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "450px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <span className="badge rounded-pill bg-warning text-dark mb-3 px-3 py-2 fw-bold">
            {blog.category}
          </span>
          <h1 className="fw-bold display-4 mb-4 lh-base">{blog.title}</h1>

          {/* card */}
          <div className="d-inline-flex align-items-center bg-dark bg-opacity-50 p-2 ps-4 rounded-pill border border-secondary">
            <img
              src={blog.author.avatar}
              width="50"
              height="50"
              className="rounded-circle border border-warning ms-3"
              alt={blog.author.name}
            />
            <div className="text-start">
              <div className="fw-bold small">{blog.author.name}</div>
              <small className="text-muted" style={{ fontSize: "10px" }}>
                {blog.author.role}
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* sid bar*/}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/*rit sid*/}
            <aside className="col-lg-4 order-lg-1">
              <div
                className="p-4 rounded-4 mb-4"
                style={{ backgroundColor: "#111", border: "1px solid #222" }}
              >
                <h5 className="text-warning mb-4 fw-bold border-bottom border-secondary pb-2">
                  تفاصيل النشر
                </h5>
                <ul className="list-unstyled d-flex flex-column gap-3">
                  <li className="d-flex justify-content-between text-muted small">
                    <span>
                      <FaClock className="ms-2" /> وقت القراءة:
                    </span>
                    <span className="text-white">{blog.readTime}</span>
                  </li>
                  <li className="d-flex justify-content-between text-muted small">
                    <span>
                      <FaCalendarAlt className="ms-2" /> تاريخ النشر:
                    </span>
                    <span className="text-white">{blog.date}</span>
                  </li>
                </ul>
              </div>

              {/* Tags */}
              <div
                className="p-4 rounded-4 mb-4"
                style={{ backgroundColor: "#111", border: "1px solid #222" }}
              >
                <h6 className="text-white mb-3">الوسوم ذات الصلة</h6>
                <div className="d-flex flex-wrap gap-2">
                  {blog.tags &&
                    blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="badge bg-secondary bg-opacity-25 text-muted fw-normal px-3 py-2"
                      >
                        <FaTag className="ms-1" size={10} /> {tag}
                      </span>
                    ))}
                </div>
              </div>
            </aside>

            <main className="col-lg-8 order-lg-2">
              <div
                className="p-lg-5 p-4 rounded-4"
                style={{
                  backgroundColor: "#111",
                  borderRight: "4px solid #ffc107",
                }}
              >
                <div className="mb-5">
                  <FaQuoteRight className="text-warning mb-3" size={30} />
                  <p
                    className="lead text-warning fw-normal italic"
                    style={{ lineHeight: "1.8" }}
                  >
                    {blog.excerpt}
                  </p>
                </div>

                {/* jeson*/}
                <div
                  className="article-body text-light"
                  style={{
                    lineHeight: "2.2",
                    fontSize: "1.1rem",
                    whiteSpace: "pre-line",
                  }}
                >
                  {blog.content}
                </div>

                <div className="mt-5 pt-4 border-top border-secondary">
                  <button
                    onClick={() => navigate(-1)}
                    className="btn btn-outline-warning btn-sm rounded-pill px-4"
                  >
                    <FaChevronRight className="ms-2" /> العودة
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}
