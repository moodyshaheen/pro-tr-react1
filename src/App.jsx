// ✅ الواردات الأساسية
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";

// ✅ مكونات تحميل وانتظار
import LotyHendeler from "./Common/LotiyHendelar/lotyHendeler";

// ✅ إشعارات Toast
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ صفحات لا تُحمّل بشكل كسول (مباشرة)
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Orders from "./Pages/Orders/Orders";

// ✅ تحميل كسول (Lazy Loading) للصفحات لتقليل وقت تحميل الصفحة
const Layout = lazy(() => import("./layout/Layout"));
const Home = lazy(() => import("./Pages/Home/Home"));
const Shop = lazy(() => import("./Pages/Shop/Shop"));
const FakeStore = lazy(() => import("./Pages/FakeStore/FakeStore"));
const DummyStore = lazy(() => import("./Pages/DummyStore/DummyStore"));
const Cart = lazy(() => import("./Pages/Cart/Cart"));
const Register = lazy(() => import("./Pages/auth/Register"));
const Login = lazy(() => import("./Pages/auth/Login"));
const Profile = lazy(() => import("./Pages/Profile/Profile"));

function App() {
  // ✅ إعداد الراوتر
  const router = createBrowserRouter([
    {
      path: "",
      element: (
        <Suspense fallback={<LotyHendeler status="main" />}>
          <Layout />
          <ToastContainer />
        </Suspense>
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Home />
            </Suspense>
          ),
        },
        {
          path: "shop",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Shop />
            </Suspense>
          ),
        },
        {
          path: "fakestore",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <FakeStore />
            </Suspense>
          ),
        },
        {
          path: "dummystore",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <DummyStore />
            </Suspense>
          ),
        },
        {
          path: "cart",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Cart />
            </Suspense>
          ),
        },
        {
          path: "register",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Register />
            </Suspense>
          ),
        },
        {
          path: "login",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Login />
            </Suspense>
          ),
        },
        {
          path: "profile",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Profile />
            </Suspense>
          ),
        },
        {
          path: "about",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <About />
            </Suspense>
          ),
        },
        {
          path: "contact",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Contact />
            </Suspense>
          ),
        },
        {
          path: "orders",
          element: (
            <Suspense fallback={<LotyHendeler status="normal" />}>
              <Orders />
            </Suspense>
          ),
        },
      ],
      errorElement: <LotyHendeler status="error" />,
    },
  ]);

  // ✅ العرض النهائي للتطبيق مع نظام التوجيه
  return <RouterProvider router={router} />;
}

export default App;
