import { useEffect, useState } from "react";
import axios from "axios";
import "./Catgories.css"; // تأكد من وجود ملف CSS المناسب

function Categories() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [productData, setProductData] = useState({});

  // جلب التصنيفات
  const getCategories = async () => {
    try {
      const { data } = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(["all", ...data]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // جلب المنتجات حسب التصنيف المختار
  const getProducts = async (category = "all") => {
    setIsLoading(true);
    try {
      let url = "https://fakestoreapi.com/products";
      if (category !== "all") {
        url = `https://fakestoreapi.com/products/category/${category}`;
      }
      const { data } = await axios.get(url);
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
    // getProducts();
  }, []);

  // لتحميل صورة الـ loading من مجلد public
  const loaderGif = "/loder.gif";

  return (
    <div className="container my-5 jj p-4 border rounded">
       <h2 className="text-center mb-5">
       <span style={{ color: "var(--main-color)" }}>Catgoryes</span>
      </h2>
      {/* 🔘 أزرار التصنيفات */}
      <div className="text-center mb-4">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`btn m-2 ${
              selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => {
              setSelectedCategory(cat);
              getProducts(cat);
            }}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* 🔘 عنوان القسم */}
   {selectedCategory && (
  <p className="my-4 h2 text-uppercase text-center text-primary">
    {selectedCategory.toUpperCase()}
  </p>
)}

      {/* 🔘 عرض المنتجات */}
      <div className="row">
        {isLoading ? (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "50vh" }}
          >
            <img
              src={loaderGif}
              alt="Loading..."
              style={{ width: "100px" }}
              className="d-block"
            />
          </div>
        ) : products.length === 0 ? (
          <p className="text-danger text-center">
            No products in this category.
          </p>
        ) : (
          products.map((prod) => (
           <div className="col-12 mb-2" key={prod.id}>
  <div
    className="card border shadow d-flex flex-row align-items-center p-2"
    style={{ height: "50px", overflow: "hidden" }}
  >
    {/* صورة المنتج */}
    <img
      src={prod.image}
      alt={prod.title}
      style={{ height: "100%", width: "40px", objectFit: "contain" }}
      className="me-3"
    />

    {/* العنوان والسعر */}
    <div className="d-flex justify-content-between align-items-center w-100">
      <h6
        className="mb-0 text-truncate"
        title={prod.title}
        style={{ maxWidth: "60%" }}
      >
        {prod.title}
      </h6>
      <span className="text-primary fw-bold">${prod.price}</span>
    </div>
  </div>
</div>

          ))
        )}
      </div>
    </div>
  );
}

export default Categories;
