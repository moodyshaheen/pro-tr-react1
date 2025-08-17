import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "swiper/css";
import "swiper/swiper-bundle.css";

import { ThemeProvider } from "./contexet/ThemeContext.jsx";
import { DisplayContexetProvider } from "./contexet/DisplayContexet.jsx";
import { CreatContexetProvider } from "./contexet/CartContexet.jsx";
import { AuthContextProvider } from "./contexet/Authcontext.jsx";
import { PalceOlderContextProvider } from "./contexet/PlaceOlderContext.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <DisplayContexetProvider>
      <CreatContexetProvider>
        <AuthContextProvider>
          <PalceOlderContextProvider>
            <App />
          </PalceOlderContextProvider>
        </AuthContextProvider>
      </CreatContexetProvider>
    </DisplayContexetProvider>
  </ThemeProvider>
);
