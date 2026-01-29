import { Link, useNavigate } from "react-router-dom";
import blogs from "../data/blogs.json";

export default function Home() {
  const navigate = useNavigate();

  const categories = [
    { name: "إضاءة", count: 3 },
    { name: "بورتريه", count: 3 },
    { name: "مناظر طبيعية", count: 2 },
    { name: "تقنيات", count: 5 },
    { name: "معدات", count: 3 },
  ];

  return (
    <>
      {/* HERO  */}
      <section className="hero-section bg-dark text-white d-flex align-items-center">
        <div className="container text-center py-5">
          <span className="badge rounded-pill border border-warning text-warning mb-3 px-3 py-2">
            مدونة عدسة
          </span>

          <h1 className="fw-bold display-5 mt-3">
            اكتشف <span className="text-warning">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "520px" }}>
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
          </p>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/blogs" className="btn btn-warning rounded-pill px-4">
              استكشف المقالات
            </Link>
            <Link
              to="/blogs"
              className="btn btn-outline-light rounded-pill px-4"
            >
              ابدأ القراءة
            </Link>
          </div>

          <div className="row justify-content-center mt-5 g-3">
            {[
              { num: "6", label: "كتّاب" },
              { num: "4", label: "تصنيفات" },
              { num: "10+", label: "قارئ" },
              { num: "50+", label: "مقالة" },
            ].map((item, i) => (
              <div className="col-6 col-md-2" key={i}>
                <div className="stat-card">
                  <h4 className="text-warning fw-bold mb-0">{item.num}</h4>
                  <small className="text-muted">{item.label}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* carrd */}
      <section className="py-5 bg-black">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="text-white">مقالات مختارة</h4>
            <span
              className="text-warning"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/blogs")}
            >
              عرض الكل →
            </span>
          </div>

          <div className="row g-4">
            {blogs.slice(0, 3).map((blog) => (
              <div className="col-12" key={blog.id}>
                <div
                  className="card bg-dark text-white border-0"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/blogs/${blog.id}`)}
                >
                  <div className="row g-0 align-items-center">
                    <div className="col-md-6 p-4">
                      <span className="badge bg-warning text-dark mb-2">
                        مميز
                      </span>
                      <h5 className="text-warning">{blog.title}</h5>
                      <p className="text-muted small">
                        {blog.content.slice(0, 120)}...
                      </p>
                      <span className="text-warning small">ابدأ القراءة →</span>
                    </div>

                    <div className="col-md-6">
                      <img
                        src={blog.image}
                        className="img-fluid rounded-end"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES  */}
      <section className="py-5 bg-dark">
        <div className="container text-center">
          <h4 className="text-white mb-2">استكشف حسب الموضوع</h4>
          <p className="text-muted mb-4">اختر الفئة التي تناسب اهتماماتك</p>

          <div className="row justify-content-center g-3">
            {categories.map((cat) => (
              <div className="col-6 col-md-2" key={cat.name}>
                <div
                  className="category-card"
                  onClick={() => navigate(`/blogs?category=${cat.name}`)}
                >
                  <h6 className="text-warning">{cat.name}</h6>
                  <small className="text-muted">{cat.count} مقالات</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  LATEST BLOGS */}
      <section className="py-5 bg-black">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <span className="badge bg-dark text-warning mb-2">الأحدث</span>
              <h4 className="text-white">أحدث المقالات</h4>
              <p className="text-muted small">محتوى جديد طازج من المطبعة</p>
            </div>

            <span
              className="text-warning"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/blogs")}
            >
              عرض الكل →
            </span>
          </div>

          <div className="row g-4">
            {blogs.slice(0, 3).map((blog) => (
              <div className="col-md-4" key={blog.id}>
                <div
                  className="card bg-dark text-white border-0 h-100"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/blogs/${blog.id}`)}
                >
                  <img src={blog.image} className="card-img-top" alt="" />
                  <div className="card-body">
                    <h6 className="text-warning">{blog.title}</h6>
                    <p className="text-muted small">
                      {blog.content.slice(0, 80)}...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
