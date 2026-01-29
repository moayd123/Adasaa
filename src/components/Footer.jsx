import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaYoutube, FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const navigate = useNavigate();

  const handleCategoryClick = (catName) => {
    navigate(`/blogs?category=${catName}`);
    window.scrollTo(0, 0);
  };

  return (
    <footer
      className="bg-black text-white pt-5 pb-3 border-top border-secondary border-opacity-10"
      dir="rtl"
    >
      <div className="container">
        <div className="row g-4 text-center text-md-end">
          <div className="col-lg-3 col-md-6">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
              <span className="bg-warning text-dark fw-bold rounded-3 px-2 py-1 me-2">
                ع
              </span>
              <h4 className="mb-0 fw-bold">عدسة</h4>
            </div>
            <p className="text-muted small lh-lg">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
              المحترفين.
            </p>
            {/* soshyal*/}
            <div className="d-flex gap-2 justify-content-center justify-content-md-start mt-3">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-sm rounded-circle border border-secondary border-opacity-25 text-white"
              >
                <FaYoutube size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-sm rounded-circle border border-secondary border-opacity-25 text-white"
              >
                <FaLinkedinIn size={14} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-sm rounded-circle border border-secondary border-opacity-25 text-white"
              >
                <FaGithub size={14} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-sm rounded-circle border border-secondary border-opacity-25 text-white"
              >
                <FaXTwitter size={14} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-warning mb-4 border-bottom border-warning border-2 d-inline-block pb-1">
              استكشف
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <Link to="/" className="text-muted text-decoration-none">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-muted text-decoration-none">
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted text-decoration-none">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-warning mb-4 border-bottom border-warning border-2 d-inline-block pb-1">
              التصنيفات
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li
                onClick={() => handleCategoryClick("إضاءة")}
                style={{ cursor: "pointer" }}
                className="text-muted hover-warning"
              >
                إضاءة
              </li>

              <li
                onClick={() => handleCategoryClick("بورتريه")}
                style={{ cursor: "pointer" }}
                className="text-warning fw-bold"
              >
                بورتريه <span className="ms-1 small">❮</span>
              </li>

              <li
                onClick={() => handleCategoryClick("مناظر طبيعية")}
                style={{ cursor: "pointer" }}
                className="text-muted hover-warning"
              >
                مناظر طبيعية
              </li>

              <li
                onClick={() => handleCategoryClick("تقنيات")}
                style={{ cursor: "pointer" }}
                className="text-muted hover-warning"
              >
                تقنيات
              </li>
            </ul>
          </div>

          <div className="col-lg-5 col-md-6">
            <h6 className="text-warning mb-4 border-bottom border-warning border-2 d-inline-block pb-1">
              ابقى على اطلاع
            </h6>
            <div className="mt-3">
              <input
                type="email"
                className="form-control bg-dark border-0 text-white py-2 mb-2 rounded-3 shadow-none"
                placeholder="أدخل بريدك الإلكتروني"
              />
              <button className="btn btn-warning w-100 py-2 fw-bold rounded-3 text-dark">
                اشترك
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-3 border-top border-secondary border-opacity-10 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="text-muted mb-0 small" style={{ fontSize: "12px" }}>
            © 2026 عدسة. صنع بكل <span className="text-danger">🧡</span> جميع
            الحقوق محفوظة.
          </p>
          <div className="d-flex gap-4 small">
            <Link
              to="/privacy"
              className="text-muted text-decoration-none"
              style={{ fontSize: "11px" }}
            >
              سياسة الخصوصية
            </Link>
            <Link
              to="/terms"
              className="text-muted text-decoration-none"
              style={{ fontSize: "11px" }}
            >
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
