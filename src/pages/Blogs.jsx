
import { useState, useEffect } from "react";
import blogsData from "../data/blogs.json"; 
import { useNavigate, useLocation } from "react-router-dom";
import { FaSearch, FaThLarge, FaBars, FaChevronRight, FaChevronLeft, FaClock } from "react-icons/fa";
import { MdOutlineArticle } from "react-icons/md"; 

const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];

export default function Blogs() {
  const navigate = useNavigate();
  const location = useLocation();

  const [category, setCategory] = useState("جميع المقالات");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const perPage = 6;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get("category");
    if (catParam) setCategory(catParam);
  }, [location]);

  const filtered = blogsData.filter(blog => {
    const matchCategory = category === "جميع المقالات" || blog.category === category;
    const matchSearch = 
      blog.title.toLowerCase().includes(search.toLowerCase()) || 
      blog.excerpt.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const pagesCount = Math.ceil(filtered.length / perPage);
  const currentBlogs = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="bg-black text-white min-vh-100 py-5" dir="rtl" style={{ paddingTop: "100px" }}>
      <div className="container"> 
        
        {/* heder */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 bg-dark bg-opacity-50 border border-warning border-opacity-25 px-3 py-1 rounded-pill mb-3">
            <MdOutlineArticle className="text-warning" />
            <span className="small text-warning fw-bold">مدونتنا</span>
            <div className="bg-warning rounded-circle" style={{ width: "6px", height: "6px" }}></div>
          </div>
          <h1 className="display-4 fw-bold mb-3">
            استكشف <span className="text-warning">مقالاتنا</span>
          </h1>
          <p className="text-muted mx-auto" style={{ maxWidth: "600px", lineHeight: "1.8" }}>
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث في عالم التصوير الفوتوغرافي.
          </p>
        </div>

        {/* --- 1. قسم البحث والتصنيفات --- */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-4">
          <div className="position-relative w-100" style={{ maxWidth: "350px" }}>
            <input
              type="text"
              className="form-control bg-dark text-white border-0 ps-5 rounded-pill py-2"
              placeholder="ابحث عن تدوينة..."
              value={search}
              onChange={(e) => {setSearch(e.target.value); setPage(1);}}
              style={{ boxShadow: "none", backgroundColor: "#1a1a1a" }}
            />
            <FaSearch className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {setCategory(cat); setPage(1);}}
                className={`btn btn-sm rounded-pill px-4 py-2 transition-all ${
                  category === cat ? "btn-warning fw-bold text-dark" : "btn-dark text-muted border-0"
                }`}
                style={{ backgroundColor: category === cat ? "" : "#1a1a1a" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25">
          <div className="text-muted small">
            تم العثور على <span className="text-white fw-bold">{filtered.length}</span> مقالات
          </div>
          <div className="d-flex gap-2">
            <button className={`btn btn-sm ${view === 'grid' ? 'text-warning' : 'text-muted'}`} onClick={() => setView('grid')}>
              <FaThLarge size={18} />
            </button>
            <button className={`btn btn-sm ${view === 'list' ? 'text-warning' : 'text-muted'}`} onClick={() => setView('list')}>
              <FaBars size={18} />
            </button>
          </div>
        </div>

        {/* viue*/}
        <div className="row g-4">
          {currentBlogs.map(blog => (
            <div key={blog.id} className={view === "grid" ? "col-md-4 col-sm-6" : "col-12"}>
              <div
                className="card h-100 bg-dark border-0 rounded-4 overflow-hidden position-relative"
                onClick={() => navigate(`/blogs/${blog.slug}`)}
                style={{ cursor: "pointer", backgroundColor: "#111" }}
              >
                <div className="position-relative">
                  <img src={blog.image} className="card-img-top" style={{ height: "240px", objectFit: "cover" }} alt={blog.title} />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="badge bg-black bg-opacity-50 text-white px-3 py-2 rounded-3" style={{ backdropFilter: "blur(5px)", fontSize: "11px" }}>
                      {blog.category}
                    </span>
                  </div>
                </div>

                <div className="card-body text-end p-4">
                  <div className="d-flex align-items-center gap-2 mb-3 text-muted" style={{ fontSize: "11px" }}>
                    <FaClock className="text-warning" size={10} />
                    <span>{blog.readTime}</span>
                    <span className="mx-1">|</span>
                    <span>{blog.date}</span>
                  </div>
                  <h5 className="fw-bold mb-3 lh-base text-white">{blog.title}</h5>
                  <p className="text-muted small mb-4" style={{ display: "-webkit-box", WebkitLineClamp: "3", WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: "1.7" }}>
                    {blog.excerpt}
                  </p>
                  <div className="pt-3 border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-2">
                        <FaChevronLeft size={12} className="text-warning" />
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <div className="text-end">
                        <p className="mb-0 small fw-bold">{blog.author.name}</p>
                        <p className="mb-0 text-muted" style={{ fontSize: "10px" }}>{blog.author.role}</p>
                      </div>
                      <img src={blog.author.avatar} width="40" height="40" className="rounded-circle border border-warning border-opacity-25" alt={blog.author.name} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* number */}
        {pagesCount > 1 && (
          <div className="mt-5 d-flex justify-content-center gap-2">
            <button className="btn btn-dark rounded-3 px-3" disabled={page === 1} onClick={() => {setPage(p => p - 1); window.scrollTo(0,0);}}>
              <FaChevronRight />
            </button>
            {[...Array(pagesCount)].map((_, i) => (
              <button key={i} className={`btn px-3 rounded-3 ${page === i + 1 ? "btn-warning text-dark fw-bold" : "btn-dark text-muted"}`} onClick={() => {setPage(i + 1); window.scrollTo(0,0);}}>
                {i + 1}
              </button>
            ))}
            <button className="btn btn-dark rounded-3 px-3" disabled={page === pagesCount} onClick={() => {setPage(p => p + 1); window.scrollTo(0,0);}}>
              <FaChevronLeft />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}